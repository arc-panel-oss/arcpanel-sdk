export { createClient, type Client } from './client.js';
export type {
  ClientOptions,
  RequestOptions,
  RequestEvent,
  ResponseEvent,
} from './core/http.js';
export {
  ArcPanelError,
  ArcPanelTaskError,
  ArcPanelConnectionError,
  ArcPanelTimeoutError,
  isArcPanelError,
  type ErrorCode,
} from './core/errors.js';
export { minPanelVersion } from './core/version.js';
export * from './generated/error-guards.js';
export { operations, type OperationId } from './generated/operations.js';
export { groups } from './generated/groups.js';
export type { components, paths } from './generated/schema.js';
export type {
  Params,
  Result,
  Method,
  Namespaces,
  Task,
  BinaryBody,
} from './features/api-types.js';
export type { Operation, WaitOptions } from './features/tasks.js';
export type { DryRunResult } from './features/dry-run.js';
export type { Download } from './features/download.js';
export type { PaginateOptions } from './features/paginate.js';
export type {
  UploadOptions,
  UploadSource,
  UploadFile,
} from './features/upload.js';
