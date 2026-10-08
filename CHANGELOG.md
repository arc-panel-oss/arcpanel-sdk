# Changelog

## Unreleased — 0.2.0

- Add `webDomains.getWebDomainLogs` (`GET /users/{user}/web-domains/{domain}/logs`):
  the last lines of the error or access log of a web domain (E37 M0).
- Fix the parameter types of operations with optional query parameters: their
  query fields (for example `limit`, `lines`, `type`) were dropped from the
  method input type.
- Panel document: commit `476a45cb8f637135d0207ecf4314f46ad9f79fa0` (no tag yet).
- Minimum ArcPanel version: `2.0.0`. No hand-written code changes; nothing to migrate.

## Unreleased — 0.1.0 preparation

- Add all 247 typed REST API v2 methods, generated operation metadata and error
  guards, authentication, custom CA support, request hooks, opt-in retries,
  pagination, dry runs, task waiting, resumed uploads and streamed downloads.
- Support Node.js 22 and later, with ESM, CommonJS and declarations.
- Panel document: commit `f3fbf3ecdaaefd8a4eb929701aeb3409b028f35e` (no tag yet).
- Minimum ArcPanel version: `2.0.0`.
- No previous SDK API to migrate. Publication is pending a panel pre-release
  tag, npm trusted-publisher setup and a PM/PL request.
