import { afterAll, afterEach, beforeAll, expect, it } from 'vitest';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import * as sdk from '../../src/index.js';

const origin = 'https://panel.example.test:8083';
const server = setupServer();
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
const client = () =>
  sdk.createClient({
    endpoint: origin,
    accessKeyId: 'test-id',
    secretKey: 'synthetic-key',
    onWarning: () => {},
  });
const task = (status: string) => ({
  id: 'task-1',
  kind: 'backup',
  status,
  exit_code: status === 'failed' ? 1 : status === 'succeeded' ? 0 : null,
  error: status === 'failed' ? 'failed command' : null,
  started_at: null,
  finished_at: null,
  queued_at: null,
  log: 'task log',
  args: null,
  resource: null,
});

it('paginates until total with encoded queries, and rejects caller-owned limit/offset', async () => {
  const offsets: string[] = [];
  server.use(
    http.get(origin + '/api/v2/users', ({ request }) => {
      const url = new URL(request.url);
      offsets.push(url.searchParams.get('offset')!);
      expect(url.searchParams.get('limit')).toBe('2');
      expect(url.searchParams.get('owner')).toBe('a&b');
      return HttpResponse.json({
        data:
          Number(offsets.at(-1)) === 0
            ? [{ username: 'a' }, { username: 'b' }]
            : [{ username: 'c' }],
        meta: { total: 3, limit: 2, offset: Number(offsets.at(-1)) },
      });
    }),
  );
  const c = client();
  const items = [];
  for await (const item of c.paginate(
    c.users.listUsers,
    { owner: 'a&b' },
    { pageSize: 2 },
  ))
    items.push(item.username);
  expect(items).toEqual(['a', 'b', 'c']);
  expect(offsets).toEqual(['0', '2']);
  await expect(
    c.paginate(c.users.listUsers, { limit: 1 }).next(),
  ).rejects.toThrow('limit');
  await expect(
    c.paginate(c.users.listUsers, { offset: 1 }).next(),
  ).rejects.toThrow('offset');
});
it('pagination stops at an empty page and honours 429 without opt-in retry', async () => {
  let calls = 0;
  server.use(
    http.get(origin + '/api/v2/users', () =>
      ++calls === 1
        ? HttpResponse.json(
            { error: { code: 'E_RATE_LIMIT', message: 'slow' } },
            { status: 429, headers: { 'Retry-After': '0' } },
          )
        : HttpResponse.json({ data: [], meta: { total: 10 } }),
    ),
  );
  const c = client();
  expect(await c.paginate(c.users.listUsers, {}).next()).toMatchObject({
    done: true,
  });
  expect(calls).toBe(2);
});
it('wait returns an immediate operation without polling', async () => {
  server.use(
    http.post(origin + '/api/v2/users/:user/backups', () =>
      HttpResponse.json({ data: { result: 'created' } }),
    ),
  );
  const op = await client().backups.createBackup({ user: 'alice' });
  expect(op.queued).toBe(false);
  expect(await op.wait()).toBe(op);
});
it('follows the Link monitor through running and rate limiting to succeeded', async () => {
  let polls = 0;
  let firstPoll = 0;
  const seen: string[] = [];
  server.use(
    http.post(origin + '/api/v2/users/:user/backups', () =>
      HttpResponse.json(
        { data: task('queued') },
        {
          status: 202,
          headers: {
            Link: '</api/v2/tasks/task-1>; rel="monitor"',
            Location: '/api/v2/tasks/wrong',
          },
        },
      ),
    ),
    http.get(origin + '/api/v2/tasks/task-1', () => {
      polls++;
      if (polls === 1) firstPoll = Date.now();
      if (polls === 2)
        return HttpResponse.json(
          { error: { code: 'E_RATE_LIMIT', message: 'slow' } },
          { status: 429, headers: { 'Retry-After': '0' } },
        );
      return HttpResponse.json({
        data: task(polls === 1 ? 'running' : 'succeeded'),
      });
    }),
  );
  const op = await client().backups.createBackup({ user: 'alice' });
  const started = Date.now();
  const done = await op.wait({
    timeout: 20000,
    onPoll: (value) => seen.push(value.status),
  });
  expect(done).toMatchObject({
    queued: true,
    task: { status: 'succeeded' },
    location: '/api/v2/tasks/task-1',
  });
  expect(seen).toEqual(['running', 'succeeded']);
  expect(polls).toBe(3);
  expect(firstPoll - started).toBeGreaterThanOrEqual(1990);
});
it.each(['failed', 'gone', 'timeout', 'abort'])(
  'reports task %s through waitForTask',
  async (mode) => {
    server.use(
      http.get(origin + '/api/v2/tasks/:id', () =>
        mode === 'gone'
          ? HttpResponse.json(
              { error: { code: 'E_GONE', message: 'expired' } },
              { status: 410 },
            )
          : HttpResponse.json(
              { data: task(mode === 'failed' ? 'failed' : 'running') },
              { headers: { 'X-Request-Id': 'poll-id' } },
            ),
      ),
    );
    const controller = new AbortController();
    const reason = new Error('stop polling');
    if (mode === 'abort') setTimeout(() => controller.abort(reason), 20);
    const promise = client().waitForTask('task-1', {
      timeout: 40,
      signal: controller.signal,
    });
    if (mode === 'failed')
      await expect(promise).rejects.toMatchObject({
        task: { exit_code: 1, error: 'failed command', log: 'task log' },
        requestId: 'poll-id',
      });
    if (mode === 'gone')
      await expect(promise).rejects.toMatchObject({
        code: 'E_GONE',
        status: 410,
      });
    if (mode === 'timeout')
      await expect(promise).rejects.toBeInstanceOf(sdk.ArcPanelTimeoutError);
    if (mode === 'abort') await expect(promise).rejects.toBe(reason);
  },
);
it('refuses a task monitor on another origin before sending credentials', async () => {
  server.use(
    http.post(origin + '/api/v2/users/:user/backups', () =>
      HttpResponse.json(
        { data: task('queued') },
        {
          status: 202,
          headers: { Location: 'https://other.example.test/steal' },
        },
      ),
    ),
  );
  await expect(
    client().backups.createBackup({ user: 'alice' }),
  ).rejects.toThrow('origin');
});
it('streams downloads and reads Unicode filename and size from headers', async () => {
  server.use(
    http.post(
      origin + '/api/v2/users/:user/files/download',
      () =>
        new HttpResponse(new Uint8Array([1, 2, 3]), {
          headers: {
            'Content-Type': 'application/zip',
            'Content-Length': '3',
            'Content-Disposition':
              "attachment; filename=archive.zip; filename*=UTF-8''hello%20world.zip",
          },
        }),
    ),
  );
  const download = await client().files.downloadFiles({
    user: 'alice',
    body: { paths: ['web'] },
  });
  expect(download).toMatchObject({
    size: 3,
    filename: 'hello world.zip',
    contentType: 'application/zip',
  });
  expect(
    new Uint8Array(await new Response(download.body).arrayBuffer()),
  ).toEqual(new Uint8Array([1, 2, 3]));
});
it.each([[[]], [[0, 2]]])(
  'uploads only missing ranges after resume: %j',
  async (received) => {
    const chunks: number[] = [];
    const ranges: number[][] = [];
    let active = 0;
    let peak = 0;
    const progress: number[] = [];
    server.use(
      http.post(
        origin + '/api/v2/users/:user/files/uploads',
        async ({ request }) => {
          expect(await request.json()).toEqual({
            path: 'web',
            name: 'file',
            size: 10,
            modified_at: 123,
            relative_path: 'folder/file',
          });
          return HttpResponse.json({
            data: { token: 'upload-1', chunk_size: 3, chunks: 4, received },
          });
        },
      ),
      http.put(
        origin + '/api/v2/users/:user/files/uploads/:token/:index',
        async ({ params, request }) => {
          active++;
          peak = Math.max(peak, active);
          const index = Number(params.index);
          chunks.push(index);
          expect(request.headers.get('Content-Type')).toBe(
            'application/octet-stream',
          );
          expect((await request.arrayBuffer()).byteLength).toBe(
            index === 3 ? 1 : 3,
          );
          await new Promise((resolve) => setTimeout(resolve, 5));
          active--;
          return new HttpResponse(null, { status: 204 });
        },
      ),
      http.post(
        origin + '/api/v2/users/:user/files/uploads/:token/finish',
        async ({ request }) => {
          expect(active).toBe(0);
          expect(await request.json()).toEqual({ on_conflict: 'overwrite' });
          return HttpResponse.json(
            { data: { name: 'file', size: 10 } },
            { status: 201 },
          );
        },
      ),
    );
    expect(
      await client().uploadFile({
        user: 'alice',
        path: 'web',
        name: 'file',
        size: 10,
        modifiedAt: 123,
        relativePath: 'folder/file',
        source: (start, end) => {
          ranges.push([start, end]);
          return new Uint8Array(end - start);
        },
        concurrency: 2,
        onConflict: 'overwrite',
        onProgress: (sent) => progress.push(sent),
      }),
    ).toEqual({ data: { name: 'file', size: 10 } });
    expect(chunks.sort()).toEqual(
      [0, 1, 2, 3].filter((index) => !received.includes(index)),
    );
    expect(ranges.sort((a, b) => a[0]! - b[0]!)).toEqual(
      [
        [0, 3],
        [3, 6],
        [6, 9],
        [9, 10],
      ].filter((_, index) => !received.includes(index)),
    );
    expect(peak).toBeLessThanOrEqual(2);
    expect(progress.at(-1)).toBe(10);
  },
);
it.each(['retry', 'failure', 'abort'])(
  'handles upload chunk %s and cleans failed sessions',
  async (mode) => {
    let attempts = 0;
    let cancelled = false;
    const controller = new AbortController();
    const reason = new Error('abort upload');
    server.use(
      http.post(origin + '/api/v2/users/:user/files/uploads', () =>
        HttpResponse.json({
          data: { token: 'upload-1', chunk_size: 3, chunks: 1, received: [] },
        }),
      ),
      http.put(
        origin + '/api/v2/users/:user/files/uploads/:token/:index',
        () => {
          attempts++;
          if (mode === 'abort') controller.abort(reason);
          return attempts < 3 || mode !== 'retry'
            ? HttpResponse.json(
                { error: { code: 'E_SERVER', message: 'chunk failed' } },
                { status: 500 },
              )
            : new HttpResponse(null, { status: 204 });
        },
      ),
      http.delete(origin + '/api/v2/users/:user/files/uploads/:token', () => {
        cancelled = true;
        return new HttpResponse(null, { status: 204 });
      }),
      http.post(
        origin + '/api/v2/users/:user/files/uploads/:token/finish',
        () => HttpResponse.json({ data: { name: 'file' } }),
      ),
    );
    const result = client().uploadFile({
      user: 'alice',
      name: 'file',
      size: 3,
      source: new Blob(['abc']),
      signal: controller.signal,
    });
    if (mode === 'retry') {
      await expect(result).resolves.toEqual({ data: { name: 'file' } });
      expect(cancelled).toBe(false);
      expect(attempts).toBe(3);
    } else {
      if (mode === 'abort') await expect(result).rejects.toBe(reason);
      else await expect(result).rejects.toBeInstanceOf(sdk.ArcPanelError);
      expect(cancelled).toBe(true);
      if (mode === 'failure') expect(attempts).toBe(3);
    }
  },
);
it('upload dry run starts no chunks and does not read the source', async () => {
  server.use(
    http.post(origin + '/api/v2/users/:user/files/uploads', ({ request }) => {
      expect(new URL(request.url).searchParams.get('dry_run')).toBe('1');
      return HttpResponse.json({ data: { dry_run: true, steps: [] } });
    }),
  );
  expect(
    await client().uploadFile({
      user: 'alice',
      name: 'file',
      size: 3,
      source: () => {
        throw new Error('source must not be read');
      },
      dryRun: true,
    }),
  ).toEqual({ data: { dry_run: true, steps: [] } });
});
it('redacts server secrets from failed task diagnostics', async () => {
  server.use(
    http.get(origin + '/api/v2/tasks/:id', () =>
      HttpResponse.json({
        data: {
          ...task('failed'),
          log: 'Authorization: Bearer test-id:synthetic-key',
          error: 'synthetic-key',
        },
      }),
    ),
  );
  try {
    await client().waitForTask('task-1');
    throw new Error('Expected rejection');
  } catch (error) {
    expect(error).toBeInstanceOf(sdk.ArcPanelTaskError);
    expect(JSON.stringify(error)).not.toContain('synthetic-key');
    expect(JSON.stringify(error)).not.toContain('Bearer');
  }
});
it('uploads an empty file as the server-required zero-byte chunk', async () => {
  let chunks = 0;
  server.use(
    http.post(origin + '/api/v2/users/:user/files/uploads', () =>
      HttpResponse.json({
        data: { token: 'empty', chunk_size: 3, chunks: 1, received: [] },
      }),
    ),
    http.put(
      origin + '/api/v2/users/:user/files/uploads/:token/:index',
      async ({ request }) => {
        chunks++;
        expect((await request.arrayBuffer()).byteLength).toBe(0);
        return new HttpResponse(null, { status: 204 });
      },
    ),
    http.post(origin + '/api/v2/users/:user/files/uploads/:token/finish', () =>
      HttpResponse.json({ data: { name: 'empty', size: 0 } }),
    ),
    http.delete(
      origin + '/api/v2/users/:user/files/uploads/:token',
      () => new HttpResponse(null, { status: 204 }),
    ),
  );
  await expect(
    client().uploadFile({
      user: 'alice',
      name: 'empty',
      size: 0,
      source: new Blob([]),
    }),
  ).resolves.toEqual({ data: { name: 'empty', size: 0 } });
  expect(chunks).toBe(1);
});
