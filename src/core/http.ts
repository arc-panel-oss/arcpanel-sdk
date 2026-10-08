import { authorization, redactor } from './auth.js';
import {
  ArcPanelConnectionError,
  ArcPanelError,
  ArcPanelTimeoutError,
} from './errors.js';
import type { components } from '../generated/schema.js';
import { errorCodes } from '../generated/error-guards.js';
import { retryDelay, sleep } from './retry.js';
import { sdkVersion, versionCheck } from './version.js';

/** Options common to all generated calls. */
export interface RequestOptions {
  signal?: AbortSignal;
  timeout?: number;
  requestId?: string;
}
/** Sanitized request information supplied to hooks. */
export interface RequestEvent {
  method: string;
  url: string;
  headers: Readonly<Record<string, string>>;
}
/** Sanitized response information supplied to hooks. */
export interface ResponseEvent extends RequestEvent {
  status: number;
  requestId?: string;
  headers: Readonly<Record<string, string>>;
}
/** Connection and transport settings. Values are supplied by the caller. */
export interface ClientOptions {
  endpoint: string;
  accessKeyId: string;
  secretKey: string;
  ca?: string | Buffer;
  insecureSkipTlsVerify?: boolean;
  timeout?: number;
  retry?: { max: number };
  userAgent?: string;
  onRequest?: (event: RequestEvent) => void;
  onResponse?: (event: ResponseEvent) => void;
  onWarning?: (message: string) => void;
}
export interface HttpResult {
  response: Response;
  data: unknown;
}
export class HttpTransport {
  readonly endpoint: string;
  private readonly config: ClientOptions;
  private readonly sanitize: (value: unknown) => unknown;
  private readonly checkVersion: (version: string | null) => void;
  private dispatcher?: Promise<import('undici').Agent>;
  constructor(config: ClientOptions) {
    const url = new URL(config.endpoint);
    if (
      !['http:', 'https:'].includes(url.protocol) ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    )
      throw new TypeError(
        'endpoint must be an HTTP(S) panel origin without credentials, query or fragment',
      );
    const path = url.pathname.replace(/\/+$/, '');
    if (path && path !== '/api/v2')
      throw new TypeError('endpoint must be the panel origin or /api/v2');
    this.endpoint = `${url.origin}/api/v2`;
    this.config = config;
    this.sanitize = redactor(config.accessKeyId, config.secretKey);
    this.checkVersion = versionCheck((message) =>
      (config.onWarning ?? console.warn)(this.redact(message)),
    );
    if (
      !Number.isInteger(config.retry?.max ?? 0) ||
      (config.retry?.max ?? 0) < 0
    )
      throw new TypeError('retry.max must be a non-negative integer');
  }
  redact<T>(value: T): T {
    return this.sanitize(value) as T;
  }
  private networkCause(value: unknown, depth = 0): Error {
    const error = new Error(
      this.redact(value instanceof Error ? value.message : String(value)),
    );
    if (value instanceof Error) {
      error.name = this.redact(value.name);
      if ('code' in value)
        Object.assign(error, { code: this.redact(value.code) });
      if (value.cause !== undefined && depth < 4)
        error.cause = this.networkCause(value.cause, depth + 1);
    }
    return error;
  }
  safeUrl(path: string): string {
    const url = new URL(
      path.startsWith('/') || /^https?:/.test(path)
        ? path
        : `${this.endpoint}/${path}`,
      this.endpoint,
    );
    if (
      url.origin !== new URL(this.endpoint).origin ||
      !url.pathname.startsWith('/api/v2/') ||
      url.username ||
      url.password
    )
      throw new TypeError(
        'Task monitor must stay on the panel origin under /api/v2/',
      );
    return url.toString();
  }
  async request(
    method: string,
    path: string,
    body: unknown,
    options: RequestOptions = {},
    binaryBody = false,
    stream = false,
  ): Promise<HttpResult> {
    const url = this.safeUrl(path);
    const max = this.config.retry?.max ?? 0;
    for (let attempt = 0; ; attempt++) {
      options.signal?.throwIfAborted();
      const timeout = options.timeout ?? this.config.timeout ?? 30000;
      const controller = new AbortController();
      const signal = options.signal
        ? AbortSignal.any([options.signal, controller.signal])
        : controller.signal;
      const timer = setTimeout(
        () => controller.abort(new ArcPanelTimeoutError(timeout)),
        timeout,
      );
      let delay: number | undefined;
      const headers: Record<string, string> = {
        Accept: stream
          ? 'application/octet-stream, application/gzip, application/json;q=0.9'
          : 'application/json',
        Authorization: authorization(
          this.config.accessKeyId,
          this.config.secretKey,
        ),
        'User-Agent': `arcpanel-sdk/${sdkVersion}${this.config.userAgent ? ' ' + this.config.userAgent : ''}`,
      };
      if (options.requestId !== undefined)
        headers['X-Request-Id'] = options.requestId;
      if (body !== undefined)
        headers['Content-Type'] = binaryBody
          ? 'application/octet-stream'
          : 'application/json';
      const event = {
        method,
        url: this.redact(url),
        headers: this.redact(headers),
      };
      let response: Response | undefined;
      let fetching = false;
      try {
        this.config.onRequest?.(event);
        const init: RequestInit & {
          dispatcher?: import('undici').Agent;
          duplex?: 'half';
        } = { method, headers, signal, redirect: 'error' };
        if (body !== undefined) {
          init.body = binaryBody ? (body as BodyInit) : JSON.stringify(body);
          if (binaryBody) init.duplex = 'half';
        }
        if (this.config.ca !== undefined || this.config.insecureSkipTlsVerify) {
          this.dispatcher ??= import('undici').then(
            ({ Agent }) =>
              new Agent({
                connect: {
                  ...(this.config.ca !== undefined
                    ? { ca: this.config.ca }
                    : {}),
                  rejectUnauthorized: !this.config.insecureSkipTlsVerify,
                },
              }),
          );
          init.dispatcher = await this.dispatcher;
        }
        fetching = true;
        response = await fetch(url, init);
        fetching = false;
        this.checkVersion(response.headers.get('ArcPanel-Version'));
        const requestId = response.headers.get('X-Request-Id');
        this.config.onResponse?.({
          ...event,
          status: response.status,
          ...(requestId !== null ? { requestId: this.redact(requestId) } : {}),
          headers: this.redact(Object.fromEntries(response.headers)),
        });
        if (response.status === 429 && attempt < max) {
          delay = retryDelay(response.headers.get('Retry-After'), attempt);
          await response.arrayBuffer();
        } else if (!response.ok) {
          let data: unknown;
          try {
            data = await response.json();
          } catch {
            data = undefined;
          }
          const candidate =
            data && typeof data === 'object' && 'error' in data
              ? data.error
              : undefined;
          const valid =
            candidate &&
            typeof candidate === 'object' &&
            'code' in candidate &&
            typeof candidate.code === 'string' &&
            (errorCodes as readonly string[]).includes(candidate.code) &&
            'message' in candidate &&
            typeof candidate.message === 'string';
          const error = valid
            ? candidate
            : { code: 'E_SERVER', message: `ArcPanel HTTP ${response.status}` };
          throw new ArcPanelError(
            response.status,
            this.redact(error) as components['schemas']['Error']['error'],
            this.redact(requestId ?? undefined),
            this.redact(response.headers.get('Retry-After') ?? undefined),
          );
        } else {
          const data =
            response.status === 204
              ? undefined
              : stream &&
                  !response.headers.get('Content-Type')?.includes('json')
                ? undefined
                : await response.json();
          return { response, data };
        }
      } catch (error) {
        if (signal.aborted) throw signal.reason;
        if (error instanceof ArcPanelError) throw error;
        if (!fetching) throw error;
        if (!response && ['GET', 'HEAD'].includes(method) && attempt < max)
          delay = retryDelay(undefined, attempt);
        else
          throw new ArcPanelConnectionError(
            this.redact(this.endpoint),
            this.networkCause(error),
          );
      } finally {
        clearTimeout(timer);
      }
      await sleep(delay ?? 0, options.signal);
    }
  }
}
