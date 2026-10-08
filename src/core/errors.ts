import type { components } from '../generated/schema.js';

/** Stable error codes from the pinned panel document. */
export type ErrorCode = components['schemas']['ErrorCode'];
type ErrorBody = components['schemas']['Error']['error'];
const errorBrand = Symbol.for('@arcpanel/sdk/ArcPanelError');
/** An HTTP failure returned by the panel. */
export class ArcPanelError extends Error {
  readonly [errorBrand] = true;
  readonly status: number;
  readonly code: ErrorCode;
  readonly requestId?: string;
  readonly retryAfter?: string;
  readonly fields?: ErrorBody['fields'];
  readonly commands?: ErrorBody['commands'];
  readonly existing?: ErrorBody['existing'];
  readonly step?: ErrorBody['step'];
  readonly applied?: ErrorBody['applied'];
  readonly conflicts?: ErrorBody['conflicts'];
  readonly path?: ErrorBody['path'];
  readonly done?: ErrorBody['done'];
  constructor(
    status: number,
    body: ErrorBody,
    requestId?: string,
    retryAfter?: string,
  ) {
    super(body.message);
    this.name = 'ArcPanelError';
    this.status = status;
    this.code = body.code;
    for (const key of [
      'fields',
      'commands',
      'existing',
      'step',
      'applied',
      'conflicts',
      'path',
      'done',
    ] as const) {
      if (body[key] !== undefined) Object.assign(this, { [key]: body[key] });
    }
    if (requestId !== undefined) this.requestId = requestId;
    if (retryAfter !== undefined) this.retryAfter = retryAfter;
  }
  /** Serialize only the structured error, never transport headers. */
  toJSON(): Record<string, unknown> {
    return {
      ...Object.fromEntries(Object.entries(this)),
      name: this.name,
      message: this.message,
    };
  }
}
/** Recognize a structured panel error, including across SDK bundles. */
export function isArcPanelError(value: unknown): value is ArcPanelError {
  return (
    value instanceof Error && Symbol.for('@arcpanel/sdk/ArcPanelError') in value
  );
}
/** Network or TLS failure before the panel answered. */
export class ArcPanelConnectionError extends Error {
  readonly endpoint: string;
  constructor(endpoint: string, cause: unknown) {
    super(`Could not connect to ${endpoint}`, { cause });
    this.name = 'ArcPanelConnectionError';
    this.endpoint = endpoint;
  }
}
/** A request or task wait exceeded its time budget. */
export class ArcPanelTimeoutError extends Error {
  readonly timeout: number;
  readonly task?: components['schemas']['Task'];
  constructor(timeout: number, task?: components['schemas']['Task']) {
    super(`ArcPanel request timed out after ${timeout} ms`);
    this.name = 'ArcPanelTimeoutError';
    this.timeout = timeout;
    if (task) this.task = task;
  }
}
/** A queued operation finished unsuccessfully. */
export class ArcPanelTaskError extends Error {
  readonly task: components['schemas']['Task'];
  readonly requestId?: string;
  constructor(task: components['schemas']['Task'], requestId?: string) {
    super(`ArcPanel task ${task.id} failed`);
    this.name = 'ArcPanelTaskError';
    this.task = task;
    if (requestId !== undefined) this.requestId = requestId;
  }
}
