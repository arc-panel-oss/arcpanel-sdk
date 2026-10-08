import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const source = JSON.parse(await readFile('openapi/SOURCE.json', 'utf8')) as {
  tag: string | null;
  commit: string;
  sha256: string;
};
const pkg = JSON.parse(await readFile('package.json', 'utf8')) as {
  version: string;
  arcpanel: { document: string; minPanelVersion: string };
};
const digest = createHash('sha256')
  .update(await readFile('openapi/openapi.json'))
  .digest('hex');
if (
  source.sha256 !== digest ||
  pkg.arcpanel.document !== (source.tag ?? source.commit)
)
  throw new Error('OpenAPI pin or package metadata does not match SOURCE.json');
if (process.argv.includes('--release')) {
  if (!source.tag)
    throw new Error(
      'Publishing requires an ArcPanel pre-release tag; a commit-only pin is not releasable',
    );
  if (process.env.GITHUB_REF_NAME !== `v${pkg.version}`)
    throw new Error('Release tag must match package.json version');
}
console.log(
  `Verified OpenAPI ${source.tag ?? source.commit}, minimum panel ${pkg.arcpanel.minPanelVersion}.`,
);
