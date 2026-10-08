import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import * as sdk from '../../src/index.js';
import pkg from '../../package.json' with { type: 'json' };

const origin = 'https://panel.example.test:8083';
const server = setupServer();
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  vi.restoreAllMocks();
});
afterAll(() => server.close());
const client = (options = {}) =>
  sdk.createClient({
    endpoint: origin,
    accessKeyId: 'test-id',
    secretKey: 'synthetic-key',
    onWarning: () => {},
    ...options,
  });

describe('HTTP client public boundary', () => {
  it('keeps a sanitized nested network cause for TLS diagnostics', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(
      new TypeError('fetch failed', {
        cause: Object.assign(new Error('synthetic-key'), {
          code: 'CERT_HAS_EXPIRED',
        }),
      }),
    );
    try {
      await client().account.getMe();
      throw new Error('Expected failure');
    } catch (error) {
      expect(error).toMatchObject({
        cause: { cause: { code: 'CERT_HAS_EXPIRED' } },
      });
      expect(String((error as Error).cause)).not.toContain('synthetic-key');
    }
  });
  it('does not retry an exception from an application request hook', async () => {
    let calls = 0;
    const failure = new Error('application hook failed');
    await expect(
      client({
        retry: { max: 2 },
        onRequest: () => {
          calls++;
          throw failure;
        },
      }).account.getMe(),
    ).rejects.toBe(failure);
    expect(calls).toBe(1);
  });
  it('exports a client factory', () =>
    expect(sdk.createClient).toBeTypeOf('function'));
  it.each([origin, origin + '/', origin + '/api/v2', origin + '/api/v2/'])(
    'normalizes %s and sends bearer auth',
    async (endpoint) => {
      server.use(
        http.get(origin + '/api/v2/me', ({ request }) => {
          expect(request.headers.get('Authorization')).toBe(
            'Bearer test-id:synthetic-key',
          );
          expect(request.headers.get('User-Agent')).toContain(
            `arcpanel-sdk/${pkg.version}`,
          );
          expect(request.headers.get('X-Request-Id')).toBe('caller-id');
          return HttpResponse.json({ data: { username: 'alice' } });
        }),
      );
      expect(
        await client({ endpoint }).account.getMe(
          {},
          { requestId: 'caller-id' },
        ),
      ).toEqual({ data: { username: 'alice' } });
    },
  );
  it('encodes path values and preserves the request body and dry-run plan', async () => {
    server.use(
      http.post(
        origin + '/api/v2/users/:user/web-domains',
        async ({ request }) => {
          expect(new URL(request.url).pathname).toContain('a%2Fb');
          expect(new URL(request.url).searchParams.get('dry_run')).toBe('1');
          expect(await request.json()).toEqual({ domain: 'example.test' });
          return HttpResponse.json({ data: { dry_run: true, steps: [] } });
        },
      ),
    );
    expect(
      await client().webDomains.createWebDomain(
        { user: 'a/b', body: { domain: 'example.test' } },
        { dryRun: true },
      ),
    ).toEqual({ data: { dry_run: true, steps: [] } });
  });
  it('preserves all error fields and request id while redacting credentials', async () => {
    const extra = {
      fields: { name: ['invalid'] },
      commands: ['v-add-user'],
      existing: '/api/v2/users/alice',
      step: null,
      applied: [],
      conflicts: ['file'],
      path: null,
      done: ['a'],
    };
    server.use(
      http.get(origin + '/api/v2/me', () =>
        HttpResponse.json(
          {
            error: {
              code: 'E_VALIDATION',
              message:
                'synthetic-key Authorization: Bearer test-id:synthetic-key',
              ...extra,
            },
          },
          { status: 422, headers: { 'X-Request-Id': 'server-id' } },
        ),
      ),
    );
    try {
      await client().account.getMe();
      throw new Error('Expected rejection');
    } catch (error) {
      expect(sdk.isValidation(error)).toBe(true);
      expect(error).toMatchObject({
        status: 422,
        code: 'E_VALIDATION',
        requestId: 'server-id',
        ...extra,
      });
      expect(String(error)).not.toContain('synthetic-key');
      expect(JSON.stringify(error)).not.toContain('Bearer');
    }
  });
  it.each(['<html>proxy</html>', '{"unexpected":true}'])(
    'maps malformed error bodies to E_SERVER',
    async (body) => {
      server.use(
        http.get(
          origin + '/api/v2/me',
          () => new HttpResponse(body, { status: 502 }),
        ),
      );
      await expect(client().account.getMe()).rejects.toMatchObject({
        status: 502,
        code: 'E_SERVER',
      });
    },
  );
  it.each(['1.10.5', undefined, '2.0.0-alpha.1'])(
    'warns once about unsupported panel version %s',
    async (version) => {
      const warnings: string[] = [];
      server.use(
        http.get(origin + '/api/v2/me', () =>
          HttpResponse.json(
            { data: {} },
            { headers: version ? { 'ArcPanel-Version': version } : {} },
          ),
        ),
      );
      const c = client({
        onWarning: (warning: string) => warnings.push(warning),
      });
      await c.account.getMe();
      await c.account.getMe();
      expect(warnings).toHaveLength(1);
      expect(warnings[0]).toContain('2.0.0');
    },
  );
  it('does not warn for a compatible panel', async () => {
    server.use(
      http.get(origin + '/api/v2/me', () =>
        HttpResponse.json(
          { data: {} },
          { headers: { 'ArcPanel-Version': '2.1.0' } },
        ),
      ),
    );
    await client({
      onWarning: () => {
        throw new Error('Compatible panel should not warn');
      },
    }).account.getMe();
  });
  it('maps an unknown error code to E_SERVER and discards unrecognized properties', async () => {
    server.use(
      http.get(origin + '/api/v2/me', () =>
        HttpResponse.json(
          {
            error: {
              code: 'PROXY_ERROR',
              message: 'invalid schema',
              status: 200,
              headers: { Authorization: 'injected' },
            },
          },
          { status: 502 },
        ),
      ),
    );
    await expect(client().account.getMe()).rejects.toMatchObject({
      status: 502,
      code: 'E_SERVER',
    });
  });
  it('waits for exponential backoff when Retry-After is absent', async () => {
    const times: number[] = [];
    server.use(
      http.get(origin + '/api/v2/me', () => {
        times.push(Date.now());
        return times.length < 3
          ? HttpResponse.json(
              { error: { code: 'E_RATE_LIMIT', message: 'slow down' } },
              { status: 429 },
            )
          : HttpResponse.json({ data: {} });
      }),
    );
    await client({ retry: { max: 2 } }).account.getMe();
    expect(times[1]! - times[0]!).toBeGreaterThanOrEqual(990);
    expect(times[2]! - times[1]!).toBeGreaterThanOrEqual(1990);
  });
  it('honours an HTTP-date Retry-After', async () => {
    let calls = 0;
    const retryAt = Math.ceil(Date.now() / 1000) * 1000 + 1000;
    server.use(
      http.get(origin + '/api/v2/me', () =>
        ++calls === 1
          ? HttpResponse.json(
              { error: { code: 'E_RATE_LIMIT', message: 'slow' } },
              {
                status: 429,
                headers: { 'Retry-After': new Date(retryAt).toUTCString() },
              },
            )
          : HttpResponse.json({ data: {} }),
      ),
    );
    await client({ retry: { max: 1 } }).account.getMe();
    expect(calls).toBe(2);
    expect(Date.now()).toBeGreaterThanOrEqual(retryAt);
  });
  it('redacts hook headers and reports the echoed request id', async () => {
    const events: unknown[] = [];
    server.use(
      http.get(origin + '/api/v2/me', () =>
        HttpResponse.json(
          { data: {} },
          { headers: { 'X-Request-Id': 'echo' } },
        ),
      ),
    );
    await client({
      onRequest: (event: unknown) => events.push(event),
      onResponse: (event: unknown) => events.push(event),
    }).account.getMe();
    expect(events).toHaveLength(2);
    expect(JSON.stringify(events)).not.toContain('synthetic-key');
    expect(events[1]).toMatchObject({ status: 200, requestId: 'echo' });
  });
  it('never retries a rate limit by default', async () => {
    let requests = 0;
    server.use(
      http.get(origin + '/api/v2/me', () => {
        requests++;
        return HttpResponse.json(
          { error: { code: 'E_RATE_LIMIT', message: 'slow down' } },
          { status: 429, headers: { 'Retry-After': '0' } },
        );
      }),
    );
    await expect(client().account.getMe()).rejects.toMatchObject({
      code: 'E_RATE_LIMIT',
    });
    expect(requests).toBe(1);
  });
  it('retries 429 with Retry-After when enabled', async () => {
    let requests = 0;
    server.use(
      http.get(origin + '/api/v2/me', () =>
        ++requests < 3
          ? HttpResponse.json(
              { error: { code: 'E_RATE_LIMIT', message: 'slow down' } },
              { status: 429, headers: { 'Retry-After': '0' } },
            )
          : HttpResponse.json({ data: {} }),
      ),
    );
    await client({ retry: { max: 2 } }).account.getMe();
    expect(requests).toBe(3);
  });
  it.each(['GET', 'POST'])(
    'retries network failures only for safe reads (%s)',
    async (method) => {
      let requests = 0;
      server.use(
        http.all(origin + '/api/v2/*', () => {
          requests++;
          return requests === 1
            ? HttpResponse.error()
            : HttpResponse.json({ data: {} });
        }),
      );
      const c = client({ retry: { max: 1 } });
      const call =
        method === 'GET'
          ? c.account.getMe()
          : c.users.createUser({
              body: {
                username: 'alice',
                password: 'Synthetic123',
                email: 'alice@example.test',
                name: 'Alice',
                package: 'default',
              },
            });
      if (method === 'GET') {
        await call;
        expect(requests).toBe(2);
      } else {
        await expect(call).rejects.toBeInstanceOf(sdk.ArcPanelConnectionError);
        expect(requests).toBe(1);
      }
    },
  );
  it('distinguishes a request timeout from a caller abort', async () => {
    server.use(
      http.get(origin + '/api/v2/me', async () => {
        await new Promise((resolve) => setTimeout(resolve, 100));
        return HttpResponse.json({ data: {} });
      }),
    );
    await expect(
      client({ timeout: 10 }).account.getMe(),
    ).rejects.toBeInstanceOf(sdk.ArcPanelTimeoutError);
    const controller = new AbortController();
    const reason = new Error('caller stopped');
    controller.abort(reason);
    await expect(
      client().account.getMe({}, { signal: controller.signal }),
    ).rejects.toBe(reason);
  });
});
