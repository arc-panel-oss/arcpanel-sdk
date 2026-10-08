import { execFileSync, spawnSync } from 'node:child_process';
import {
  readFileSync,
  mkdirSync,
  mkdtempSync,
  writeFileSync,
  rmSync,
} from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('OpenAPI generation', () => {
  it('generates the complete operation table and typed namespaces from the pin', async () => {
    const run = spawnSync(
      process.execPath,
      ['--import', 'tsx', 'scripts/generate.ts'],
      { encoding: 'utf8' },
    );
    expect(run.status, run.stderr).toBe(0);
    const { operations } = await import('../../src/generated/operations.js');
    const document = JSON.parse(readFileSync('openapi/openapi.json', 'utf8'));
    const ids = Object.values(document.paths).flatMap((methods: unknown) =>
      Object.values(
        methods as Record<string, { operationId?: string }>,
      ).flatMap((op) => (op.operationId ? [op.operationId] : [])),
    );
    expect(Object.keys(operations).sort()).toEqual(ids.sort());
    expect(operations.startUpload).toMatchObject({
      dryRun: true,
      async: false,
      pathParams: ['user'],
    });
    expect(operations.downloadBackup.kind).toBe('json-or-binary');
    expect(operations.listUsers.itemSchema).toBe('User');
    expect(operations.getWebDomainLogs).toMatchObject({
      method: 'GET',
      path: '/users/{user}/web-domains/{domain}/logs',
      namespace: 'webDomains',
      mutating: false,
      dryRun: false,
      kind: 'json',
      pathParams: ['user', 'domain'],
      queryParams: ['type', 'lines'],
    });
    execFileSync(process.execPath, ['--import', 'tsx', 'scripts/generate.ts']);
  });
});

it.each([
  'no tag',
  'several tags',
  'namespace collision',
  'unknown response kind',
])('rejects an ambiguous document: %s', (mode) => {
  mkdirSync('temp', { recursive: true });
  const directory = mkdtempSync('temp/generate-');
  const document = JSON.parse(readFileSync('openapi/openapi.json', 'utf8'));
  const operation = document.paths['/me'].get;
  if (mode === 'no tag') operation.tags = [];
  if (mode === 'several tags') operation.tags = ['Account', 'Users'];
  if (mode === 'namespace collision')
    document.paths['/users'].get.tags = ['A.ccount'];
  if (mode === 'unknown response kind')
    operation.responses['200'].content = {
      'image/png': { schema: { type: 'string', format: 'binary' } },
    };
  writeFileSync(`${directory}/openapi.json`, JSON.stringify(document));
  try {
    const result = spawnSync(
      process.execPath,
      [
        '--import',
        'tsx',
        'scripts/generate.ts',
        `${directory}/openapi.json`,
        `${directory}/generated`,
      ],
      { encoding: 'utf8' },
    );
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(
      mode === 'namespace collision'
        ? /Namespace collision/
        : mode === 'unknown response kind'
          ? /Unsupported response kind/
          : /exactly one tag/,
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
