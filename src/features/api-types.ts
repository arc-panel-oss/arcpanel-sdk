import type {
  operations as SchemaOperations,
  components,
} from '../generated/schema.js';
import type { OperationId, operations } from '../generated/operations.js';
import type { groups } from '../generated/groups.js';
import type { RequestOptions } from '../core/http.js';
import type { DryRunResult } from './dry-run.js';
import type { Download } from './download.js';
import type { Operation } from './tasks.js';

type Simplify<T> = { [K in keyof T]: T[K] };
/** Raw request bytes, including a Node.js readable stream. */
export type BinaryBody = BodyInit | AsyncIterable<Uint8Array>;
type ParametersOf<I extends OperationId> = SchemaOperations[I]['parameters'];
// Optional query objects are `{…} | undefined`: drop undefined and do not
// distribute, or the union with `object` would erase every query field.
type Part<I extends OperationId, K extends 'path' | 'query'> = [
  NonNullable<ParametersOf<I>[K]>,
] extends [infer P]
  ? [P] extends [never]
    ? object
    : P extends Record<string, unknown>
      ? P
      : object
  : never;
type Body<I extends OperationId> = SchemaOperations[I] extends {
  requestBody?: infer B;
}
  ? NonNullable<B> extends { content: infer C }
    ? C extends { 'application/octet-stream': unknown }
      ? { body: BinaryBody }
      : C extends { 'application/json': infer J }
        ? SchemaOperations[I] extends { requestBody: unknown }
          ? { body: J }
          : { body?: J }
        : object
    : object
  : object;
/** Path and query parameters plus the request body of one operation. */
export type Params<I extends OperationId> = Simplify<
  Part<I, 'path'> & Omit<Part<I, 'query'>, 'dry_run'> & Body<I>
>;
type Responses<I extends OperationId> = SchemaOperations[I]['responses'];
type SuccessKey<I extends OperationId> = {
  [K in keyof Responses<I>]: `${K & number}` extends `2${string}`
    ? K extends 202
      ? never
      : K
    : never;
}[keyof Responses<I>];
type Json<R> = R extends { content: { 'application/json': infer J } }
  ? Exclude<J, DryRunResult>
  : R extends { content?: never }
    ? void
    : never;
/** Normal result of an operation, excluding the dry-run alternative. */
export type Result<I extends OperationId> =
  (typeof operations)[I]['kind'] extends 'json'
    ? Json<Responses<I>[SuccessKey<I>]>
    : Download;
type CallResult<I extends OperationId> =
  (typeof operations)[I]['async'] extends true
    ? Operation<Result<I>>
    : Result<I>;
type Arguments<I extends OperationId, O> =
  object extends Params<I>
    ? [params?: Params<I>, options?: O]
    : [params: Params<I>, options?: O];
type NormalOptions<I extends OperationId> = RequestOptions &
  ((typeof operations)[I]['dryRun'] extends true ? { dryRun?: false } : object);
/** Typed generated call, with dry-run overloads only when supported. */
export type Method<I extends OperationId> = {
  (...args: Arguments<I, NormalOptions<I>>): Promise<CallResult<I>>;
} & ((typeof operations)[I]['dryRun'] extends true
  ? {
      (
        params: Params<I>,
        options: RequestOptions & { dryRun: true },
      ): Promise<DryRunResult>;
      (
        params: Params<I>,
        options: RequestOptions & { dryRun: boolean },
      ): Promise<CallResult<I> | DryRunResult>;
    }
  : object);
/** Generated namespaces preserve the panel's operationId names. */
export type Namespaces = {
  [G in keyof typeof groups]: { [I in (typeof groups)[G][number]]: Method<I> };
};
/** Task resource as returned by API v2. */
export type Task = components['schemas']['Task'];
