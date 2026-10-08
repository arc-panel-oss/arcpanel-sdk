import { operations, type OperationId } from './generated/operations.js';
import { groups } from './generated/groups.js';
import {
  HttpTransport,
  type ClientOptions,
  type RequestOptions,
} from './core/http.js';
import type { Namespaces, Task } from './features/api-types.js';
import { download } from './features/download.js';
import { immediate, queued, monitor, waitForTask } from './features/tasks.js';
import { paginate } from './features/paginate.js';
import {
  upload,
  type UploadFile,
  type UploadOptions,
} from './features/upload.js';

/** ArcPanel namespaces with pagination, task waiting and streamed uploads. */
export type Client = Namespaces & {
  paginate: typeof paginate;
  waitForTask: (
    id: string,
    options?: import('./features/tasks.js').WaitOptions,
  ) => ReturnType<typeof waitForTask>;
  uploadFile: UploadFile;
};
/** Create a client from explicit connection settings. No configuration is read. */
export function createClient(config: ClientOptions): Client {
  const transport = new HttpTransport(config);
  const call = async (
    id: OperationId,
    params: Record<string, unknown> = {},
    options: RequestOptions & { dryRun?: boolean } = {},
  ) => {
    const operation = operations[id];
    if (options.dryRun && !operation.dryRun)
      throw new TypeError(`${id} does not accept dryRun`);
    let path: string = operation.path;
    for (const key of operation.pathParams) {
      if (params[key] === undefined)
        throw new TypeError(`Missing path parameter ${key}`);
      path = path.replace(`{${key}}`, encodeURIComponent(String(params[key])));
    }
    const query = new URLSearchParams();
    for (const key of operation.queryParams) {
      const value = params[key];
      if (value !== undefined && value !== null) {
        if (Array.isArray(value))
          for (const item of value) query.append(`${key}[]`, String(item));
        else query.set(key, String(value));
      }
    }
    if (options.dryRun) query.set('dry_run', '1');
    const result = await transport.request(
      operation.method,
      `${transport.endpoint}${path}${query.size ? '?' + query.toString() : ''}`,
      params.body,
      options,
      id === 'uploadChunk',
      operation.kind !== 'json' && !options.dryRun,
    );
    if (options.dryRun) return result.data;
    if (result.response.status === 202) {
      const task = (result.data as { data: Task }).data;
      return queued(transport, task, monitor(result.response, task, transport));
    }
    const value =
      operation.kind !== 'json' ? download(result.response) : result.data;
    return operation.async ? immediate(value) : value;
  };
  const namespaces: Record<string, Record<string, unknown>> = {};
  for (const [group, ids] of Object.entries(groups))
    namespaces[group] = Object.fromEntries(
      ids.map((id) => [
        id,
        (
          params?: Record<string, unknown>,
          options?: RequestOptions & { dryRun?: boolean },
        ) => call(id, params, options),
      ]),
    );
  const result = namespaces as unknown as Namespaces;
  return Object.assign(result, {
    paginate,
    waitForTask: (
      id: string,
      options?: import('./features/tasks.js').WaitOptions,
    ) => waitForTask(transport, id, options),
    uploadFile: ((options: UploadOptions) =>
      upload(result.files, options)) as UploadFile,
  });
}
