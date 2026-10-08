import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { createWriteStream } from 'node:fs';
import { createClient } from '../src/index.js';

const client = createClient({
  endpoint: process.env.ARCPANEL_ENDPOINT!,
  accessKeyId: process.env.ARCPANEL_ACCESS_KEY_ID!,
  secretKey: process.env.ARCPANEL_SECRET_KEY!,
  ca: await readFile(process.env.ARCPANEL_CA_FILE!, 'utf8'),
});
const file = process.argv[2]!;
const info = await stat(file);
await client.uploadFile({
  user: 'alice',
  path: 'web/example.com/public_html',
  name: 'site.zip',
  size: info.size,
  modifiedAt: Math.floor(info.mtimeMs),
  source: (start, end) => createReadStream(file, { start, end: end - 1 }),
  onConflict: 'overwrite',
});
const archive = await client.files.downloadFiles({
  user: 'alice',
  body: { paths: ['web/example.com/public_html/site.zip'] },
});
await pipeline(
  // TypeScript's DOM and Node web-stream declarations differ; Node fetch uses this stream.
  Readable.fromWeb(
    archive.body as import('node:stream/web').ReadableStream<Uint8Array>,
  ),
  createWriteStream('downloaded-site.zip'),
);
