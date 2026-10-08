# ArcPanel SDK

Follow the [workspace guide](../AGENTS.md). Work on `develop`; push only when
the maintainer asks. Do not read environment files or print credentials.

The approved design and conventions are in the central documentation repository:

- [E35 specification](https://github.com/arc-panel-oss/docs/blob/main/features/specs/2026-10-08-005-e35-sdk-design.md)
- [SDK conventions](https://github.com/arc-panel-oss/docs/blob/main/sdk.md)

Use test-driven development. Run `npm test`, `npm run typecheck`, `npm run lint`,
`npm run build`, `npm run test:types`, `npm run api-report`, and
`npm run check:package` before a milestone commit. Generated files are committed
and must come from `npm run generate`. Keep `openapi/openapi.json` immutable;
update the pin using `npm run sync-openapi -- <tag-or-commit>`.

E2E is opt-in and limited to the WSL distro `arcpanel-test`; use the isolated
accounts created by `test/e2e/setup.sh`. Run teardown even after failure.
