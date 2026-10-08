import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const ref = process.argv[2];
if (!ref || ref.startsWith('-'))
  throw new Error(
    'Usage: npm run sync-openapi -- <tag-or-commit> [local-arcpanel-repository]',
  );
const repository = resolve(process.argv[3] ?? '../arcpanel');
const git = (...args: string[]) =>
  execFileSync('git', ['-C', repository, ...args], {
    maxBuffer: 16 * 1024 * 1024,
  });
const commit = git('rev-parse', '--verify', `${ref}^{commit}`)
  .toString()
  .trim();
const isTag = git('tag', '--points-at', commit)
  .toString()
  .trim()
  .split('\n')
  .includes(ref);
const document = git('show', `${commit}:docs/api/v2/openapi.json`);
JSON.parse(document.toString());
await mkdir('openapi', { recursive: true });
await writeFile('openapi/openapi.json', document);
await writeFile(
  'openapi/SOURCE.json',
  JSON.stringify(
    {
      repository: 'https://github.com/arc-panel-oss/arcpanel',
      tag: isTag ? ref : null,
      commit,
      sha256: createHash('sha256').update(document).digest('hex'),
    },
    null,
    2,
  ) + '\n',
);
const pkg = JSON.parse(await readFile('package.json', 'utf8')) as {
  arcpanel: { document: string };
};
pkg.arcpanel.document = isTag ? ref : commit;
await writeFile('package.json', JSON.stringify(pkg, null, 2) + '\n');
