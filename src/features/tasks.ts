import type { HttpTransport } from '../core/http.js';
import {
  ArcPanelError,
  ArcPanelTaskError,
  ArcPanelTimeoutError,
} from '../core/errors.js';
import { retryDelay, sleep } from '../core/retry.js';
import type { Task } from './api-types.js';

/** Controls polling of a queued operation. */
export interface WaitOptions {
  timeout?: number;
  signal?: AbortSignal;
  onPoll?: (task: Task) => void;
}
/** A synchronous response or a queued task, with explicit waiting. */
export type Operation<T> = (
  { queued: false; data: T } | { queued: true; task: Task; location: string }
) & { wait(options?: WaitOptions): Promise<Operation<T>> };
export function immediate<T>(data: T): Operation<T> {
  const operation: Operation<T> = {
    queued: false,
    data,
    wait: async () => operation,
  };
  return operation;
}
export function queued<T>(
  transport: HttpTransport,
  task: Task,
  location: string,
): Operation<T> {
  transport.safeUrl(location);
  return {
    queued: true,
    task,
    location,
    wait: (options) => poll<T>(transport, task, location, options),
  };
}
export async function poll<T>(
  transport: HttpTransport,
  initial: Task,
  location: string,
  options: WaitOptions = {},
  immediatePoll = false,
): Promise<Operation<T>> {
  const timeout = options.timeout ?? 600000;
  let current = initial;
  const deadline = new AbortController();
  const timer = setTimeout(
    () =>
      deadline.abort(
        new ArcPanelTimeoutError(timeout, transport.redact(current)),
      ),
    timeout,
  );
  const signal = options.signal
    ? AbortSignal.any([options.signal, deadline.signal])
    : deadline.signal;
  let interval = 2000;
  let first = immediatePoll;
  try {
    while (true) {
      signal.throwIfAborted();
      if (current.status === 'failed')
        throw new ArcPanelTaskError(transport.redact(current));
      if (current.status === 'succeeded')
        return queued(transport, current, location);
      // Poll an id immediately, then space subsequent requests.
      if (!first) await sleep(interval, signal);
      first = false;
      let result;
      try {
        result = await transport.request('GET', location, undefined, {
          signal,
        });
      } catch (error) {
        if (error instanceof ArcPanelError && error.status === 429) {
          await sleep(retryDelay(error.retryAfter, 0), signal);
          first = true;
          continue;
        }
        throw error;
      }
      current = (result.data as { data: Task }).data;
      options.onPoll?.(current);
      if (current.status === 'failed')
        throw new ArcPanelTaskError(
          transport.redact(current),
          transport.redact(
            result.response.headers.get('X-Request-Id') ?? undefined,
          ),
        );
      if (current.status === 'succeeded')
        return queued(transport, current, location);
      interval = Math.min(15000, interval * 1.5);
    }
  } finally {
    clearTimeout(timer);
  }
}
export async function waitForTask(
  transport: HttpTransport,
  id: string,
  options?: WaitOptions,
): Promise<Operation<never>> {
  const initial: Task = {
    id,
    status: 'queued',
    kind: '',
    exit_code: null,
    error: null,
    started_at: null,
    finished_at: null,
    queued_at: null,
    log: '',
    args: null,
    resource: null,
  };
  return poll(
    transport,
    initial,
    `${transport.endpoint}/tasks/${encodeURIComponent(id)}`,
    options,
    true,
  );
}
export function monitor(
  response: Response,
  task: Task,
  transport: HttpTransport,
): string {
  const link = response.headers
    .get('Link')
    ?.split(',')
    .find((value) => /rel\s*=\s*"?monitor"?/i.test(value))
    ?.match(/<([^>]+)>/)?.[1];
  return (
    link ??
    response.headers.get('Location') ??
    `${transport.endpoint}/tasks/${encodeURIComponent(task.id)}`
  );
}
