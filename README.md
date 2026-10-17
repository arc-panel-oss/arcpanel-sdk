# @arcpanel/sdk

Typed Node.js client for ArcPanel REST API v2, with all 307 operations grouped
by the document's tags. Requires Node.js 22 or later and ArcPanel 2.0.0 or later.
The API document is pinned to the panel's commit `4b0abe7`, the 2.2.0 release
candidate (E43); operations added after 2.0.0 need a panel release that
includes them (see the changelog).

```sh
npm install @arcpanel/sdk
```

```ts
import { createClient, isNotExist } from '@arcpanel/sdk';

const client = createClient({
  endpoint: 'https://panel.example.com:8083',
  accessKeyId: process.env.ARCPANEL_ACCESS_KEY_ID!,
  secretKey: process.env.ARCPANEL_SECRET_KEY!,
  // ca: yourPanelCaPem,
});

const plan = await client.webDomains.createWebDomain(
  { user: 'alice', body: { domain: 'example.com' } },
  { dryRun: true },
);
console.log(plan.data.steps);

for await (const user of client.paginate(client.users.listUsers, {})) {
  console.log(user.username);
}

const operation = await client.backups.createBackup({ user: 'alice' });
await operation.wait({ timeout: 600_000 });

try {
  await client.users.getUser({ user: 'missing-user' });
} catch (error) {
  if (isNotExist(error)) console.log(error.code, error.requestId);
  else throw error;
}
```

Methods retain their `operationId` names and the panel's response bodies.
Path/query parameters are named as in OpenAPI; JSON or binary request bytes go
under `body`. Each call accepts `signal`, `timeout` and `requestId`. Only methods
that support dry runs accept `dryRun`, and `dryRun: true` selects a typed plan.
Queued calls return `Operation<T>` and require explicit `.wait()`.
`waitForTask(id)` resumes waiting from a stored task id. A queued remote backup
download must be called again after its task succeeds to obtain the archive.

Retries are off by default. `retry: { max: 3 }` retries rate limits for any
method and network failures for GET/HEAD; mutating network failures are never
replayed. Pagination and task waiting honour `Retry-After` independently.
`onRequest` and `onResponse` receive sanitized transport metadata; `onWarning`
receives the one-time panel-version warning.

`downloadFiles` and `dumpDatabase` return web streams with filename, size and
content type. Consume or cancel the stream. `uploadFile` reads a Blob or an
exclusive-end range source, resumes missing chunks, sends at most four chunks
at once, and cancels the session on failure. See [file example](examples/files.ts).

## Development

```sh
npm ci
npm run verify-source
npm run generate
npm test
npm run typecheck
npm run lint
npm run build
npm run test:types
npm run api-report
npm run check:package
```

`test/unit` uses MSW at the HTTP boundary. `test/contract` calls every method
against the pinned Prism document, with a small gateway providing the `/api/v2`
mount that Prism does not add. E2E is opt-in: [test-server instructions](test/e2e/README.md).
Generated files and the API Extractor report are committed and checked in CI on
Node.js 22 and 24. Runtime dependencies contain only `undici` for custom TLS.

Pin with `npm run sync-openapi -- <panel-tag-or-commit> [local-panel-repository]`;
the default sibling checkout is `../arcpanel`. Regenerate and commit the pin in
its own `chore(openapi)` change. CI compares the newer panel contract using
[oasdiff](https://github.com/oasdiff/oasdiff/blob/main/docs/BREAKING-CHANGES.md).

## Release

Use Changesets on `develop` and review the release changes in a PR to `main`.
Releases publish through npm trusted publishing for this repository's
`publish.yml` workflow and `npm-release` environment, which requires PM/PL
reviewers. npm only accepts a trusted publisher for a package that already
exists, so the first publish (0.3.0) used a short-lived `NPM_TOKEN` secret in
that environment; after it, configure the trusted publisher, delete the token
and the secret, and set the package to disallow tokens. Every publish needs a
new request from a PM or PL. A `vX.Y.Z` tag on `main` starts the workflow,
which checks the tag, the pin and all package gates before publishing with
provenance. SDK 0.x minor changes may change the public API; each changelog
entry must explain the migration and name the panel pin and minimum version.

Rollback: stop the release workflow before approval if checks fail. After a
publish, a maintainer may deprecate the faulty version and publish a corrected
patch; do not rewrite a published version or tag.

Design: [E35 specification](https://github.com/arc-panel-oss/docs/blob/main/features/specs/2026-10-08-005-e35-sdk-design.md)
and [SDK conventions](https://github.com/arc-panel-oss/docs/blob/main/sdk.md).
