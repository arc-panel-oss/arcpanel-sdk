import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import { createServer, request, type Server } from 'node:http';
import { beforeAll, afterAll, expect, it } from 'vitest';
import { createServer as createPrismServer } from '@stoplight/prism-http-server';
import { getHttpOperationsFromSpec } from '@stoplight/prism-http';
import { createLogger } from '@stoplight/prism-core';
import {
  createClient,
  operations,
  groups,
  ArcPanelError,
} from '../../src/index.js';
import { example, type Document } from '../fixtures/openapi.js';

const document = JSON.parse(
  readFileSync('openapi/openapi.json', 'utf8'),
) as Document;
const endpoint = 'http://127.0.0.1:4015';
let prism: ReturnType<typeof createPrismServer>;
let gateway: Server;
let logs = '';
beforeAll(async () => {
  const apiOperations = await getHttpOperationsFromSpec('openapi/openapi.json');
  prism = createPrismServer(apiOperations, {
    cors: false,
    config: {
      validateRequest: true,
      validateResponse: true,
      checkSecurity: true,
      errors: true,
      mock: { dynamic: false },
      isProxy: false,
      upstreamProxy: undefined,
    },
    components: {
      logger: createLogger(
        'contract',
        {},
        {
          write: (chunk: string) => {
            logs += chunk;
          },
        },
      ),
    },
  });
  await prism.listen(4016, '127.0.0.1');
  // Prism serves document-relative paths. The gateway supplies its /api/v2 mount.
  gateway = createServer((incoming, outgoing) => {
    const upstream = request(
      {
        hostname: '127.0.0.1',
        port: 4016,
        path: incoming.url!.replace(/^\/api\/v2/, ''),
        method: incoming.method,
        headers: incoming.headers,
      },
      (response) => {
        outgoing.writeHead(response.statusCode!, response.headers);
        response.pipe(outgoing);
      },
    );
    upstream.on('error', () => {
      outgoing.writeHead(502);
      outgoing.end();
    });
    incoming.pipe(upstream);
  });
  gateway.listen(4015, '127.0.0.1');
  await once(gateway, 'listening');
});
afterAll(async () => {
  if (gateway) {
    gateway.closeAllConnections();
    gateway.close();
  }
  if (prism) await prism.close();
});

it('exposes precisely every pinned operation through its tag namespace', () => {
  const ids = Object.values(document.paths).flatMap((methods) =>
    Object.values(methods).flatMap((op) =>
      op.operationId ? [op.operationId] : [],
    ),
  );
  expect(Object.keys(operations).sort()).toEqual(ids.sort());
  expect(Object.values(groups).flat().sort()).toEqual(ids.sort());
});
const client = createClient({
  endpoint,
  accessKeyId: 'contract-id',
  secretKey: 'synthetic-key',
  onWarning: () => {},
});
for (const [path, methods] of Object.entries(document.paths))
  for (const [, operation] of Object.entries(methods)) {
    if (!operation.operationId) continue;
    it(`Prism validates ${operation.operationId}`, async () => {
      const id = operation.operationId as keyof typeof operations;
      const metadata = operations[id];
      const namespace = (
        client as unknown as Record<
          string,
          Record<string, (params: Record<string, unknown>) => Promise<unknown>>
        >
      )[metadata.namespace]!;
      const params: Record<string, unknown> = {};
      for (const parameter of operation.parameters ?? [])
        if (parameter.in === 'path' || parameter.required)
          params[parameter.name] = example(
            parameter.schema,
            document,
            parameter.name,
          );
      if (operation.requestBody?.required) {
        const content = operation.requestBody.content;
        const schema =
          content['application/json']?.schema ??
          content['application/octet-stream']?.schema;
        params.body = example(schema!, document);
      }
      expect(metadata.path).toBe(path);
      const logStart = logs.length;
      let result: unknown;
      try {
        result = await namespace[id]!(params);
      } catch (error) {
        throw new Error(
          `${id}: ${error instanceof ArcPanelError ? JSON.stringify(error) : String(error)}\n${logs.slice(logStart)}`,
        );
      }
      const value = result as
        | {
            body?: ReadableStream;
            queued?: boolean;
            data?: { body?: ReadableStream };
          }
        | undefined;
      if (value?.body) await new Response(value.body).arrayBuffer();
      if (value?.queued === false && value.data?.body)
        await new Response(value.data.body).arrayBuffer();
      expect(logs.slice(logStart)).not.toMatch(
        /RequestValidationError|Invalid request|Violation:/i,
      );
    });
  }
