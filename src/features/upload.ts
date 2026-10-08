import type { Method, Params, Result, BinaryBody } from './api-types.js';
import type { RequestOptions } from '../core/http.js';
import type { DryRunResult } from './dry-run.js';

/** Lazily readable upload bytes; end is exclusive. */
export type UploadSource =
  Blob | ((start: number, end: number) => BinaryBody | Promise<BinaryBody>);
/** Upload identity, conflict policy, cancellation and progress. */
export interface UploadOptions extends RequestOptions {
  user: string;
  path?: string;
  name: string;
  size: number;
  modifiedAt?: number;
  relativePath?: string;
  source: UploadSource;
  concurrency?: number;
  onConflict?: 'fail' | 'skip' | 'overwrite' | 'rename';
  onProgress?: (sent: number, total: number) => void;
  dryRun?: boolean;
}
export interface UploadMethods {
  startUpload: Method<'startUpload'>;
  uploadChunk: Method<'uploadChunk'>;
  finishUpload: Method<'finishUpload'>;
  cancelUpload: Method<'cancelUpload'>;
}
/** Finish result, or a change plan when dryRun is true. */
export interface UploadFile {
  (options: UploadOptions & { dryRun: true }): Promise<DryRunResult>;
  (
    options: UploadOptions & { dryRun?: false },
  ): Promise<Result<'finishUpload'>>;
  (options: UploadOptions): Promise<Result<'finishUpload'> | DryRunResult>;
}
export async function upload(
  methods: UploadMethods,
  options: UploadOptions,
): Promise<Result<'finishUpload'> | DryRunResult> {
  const concurrency = options.concurrency ?? 4;
  if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 4)
    throw new TypeError('concurrency must be from 1 to 4');
  if (!Number.isSafeInteger(options.size) || options.size < 0)
    throw new TypeError('size must be a non-negative safe integer');
  options.signal?.throwIfAborted();
  const body: Params<'startUpload'>['body'] = {
    name: options.name,
    size: options.size,
    ...(options.path !== undefined ? { path: options.path } : {}),
    ...(options.modifiedAt !== undefined
      ? { modified_at: options.modifiedAt }
      : {}),
    ...(options.relativePath !== undefined
      ? { relative_path: options.relativePath }
      : {}),
  };
  if (options.dryRun)
    return methods.startUpload(
      { user: options.user, body },
      { ...options, dryRun: true },
    );
  const controller = new AbortController();
  const signal = options.signal
    ? AbortSignal.any([options.signal, controller.signal])
    : controller.signal;
  const callOptions = { ...options, signal, dryRun: false as const };
  const { data: session } = await methods.startUpload(
    { user: options.user, body },
    callOptions,
  );
  const params = { user: options.user, token: session.token };
  try {
    if (
      !Number.isSafeInteger(session.chunk_size) ||
      session.chunk_size <= 0 ||
      session.chunks !==
        Math.max(1, Math.ceil(options.size / session.chunk_size))
    )
      throw new Error('Invalid upload session');
    const received = new Set(session.received);
    const bytes = (index: number) =>
      Math.min(session.chunk_size, options.size - index * session.chunk_size);
    let sent = [...received].reduce((total, index) => total + bytes(index), 0);
    options.onProgress?.(sent, options.size);
    const pending = Array.from(
      { length: session.chunks },
      (_, index) => index,
    ).filter((index) => !received.has(index));
    let cursor = 0;
    let failure: unknown;
    const worker = async () => {
      while (cursor < pending.length && !signal.aborted) {
        const index = pending[cursor++]!;
        try {
          for (let attempt = 0; ; attempt++) {
            signal.throwIfAborted();
            try {
              const start = index * session.chunk_size;
              const end = start + bytes(index);
              const chunk =
                options.source instanceof Blob
                  ? options.source.slice(start, end)
                  : await options.source(start, end);
              await methods.uploadChunk(
                { ...params, index, body: chunk },
                callOptions,
              );
              break;
            } catch (error) {
              if (signal.aborted || attempt >= 2) throw error;
            }
          }
          sent += bytes(index);
          options.onProgress?.(sent, options.size);
        } catch (error) {
          if (!controller.signal.aborted) {
            failure = error;
            controller.abort(error);
          }
        }
      }
    };
    await Promise.all(
      Array.from({ length: Math.min(concurrency, pending.length) }, worker),
    );
    if (failure !== undefined) throw failure;
    signal.throwIfAborted();
    return await methods.finishUpload(
      { ...params, body: { on_conflict: options.onConflict ?? 'fail' } },
      callOptions,
    );
  } catch (error) {
    // Cancellation has its own signal so an aborted transfer still cleans up.
    try {
      await methods.cancelUpload(params, {
        ...(options.timeout !== undefined ? { timeout: options.timeout } : {}),
      });
    } catch {
      /* Preserve the transfer's original failure. */
    }
    throw options.signal?.aborted ? options.signal.reason : error;
  }
}
