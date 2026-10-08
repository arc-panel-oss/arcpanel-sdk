import type { RequestOptions } from '../core/http.js';
import { ArcPanelError } from '../core/errors.js';
import { retryDelay, sleep } from '../core/retry.js';

/** Page iteration controls; the iterator owns limit and offset. */
export interface PaginateOptions extends RequestOptions {
  pageSize?: number;
}
/** Walk a list method's response items without unwrapping regular calls. */
export async function* paginate<P, T>(
  method: (
    params: P & { limit?: number; offset?: number },
    options?: RequestOptions,
  ) => Promise<{ data: T[]; meta?: { total: number } }>,
  params: P,
  options: PaginateOptions = {},
): AsyncGenerator<T> {
  if (
    params &&
    typeof params === 'object' &&
    ('limit' in params || 'offset' in params)
  )
    throw new TypeError('paginate owns limit and offset');
  const limit = options.pageSize ?? 100;
  if (!Number.isInteger(limit) || limit < 1 || limit > 1000)
    throw new TypeError('pageSize must be an integer from 1 to 1000');
  for (let offset = 0; ; offset += limit) {
    options.signal?.throwIfAborted();
    let result;
    while (true) {
      try {
        result = await method({ ...params, limit, offset }, options);
        break;
      } catch (error) {
        if (!(error instanceof ArcPanelError) || error.status !== 429)
          throw error;
        await sleep(retryDelay(error.retryAfter, 0), options.signal);
      }
    }
    if (!result.data.length) return;
    for (const item of result.data) {
      options.signal?.throwIfAborted();
      yield item;
    }
    if (result.meta && offset + limit >= result.meta.total) return;
  }
}
