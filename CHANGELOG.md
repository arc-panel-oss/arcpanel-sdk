# Changelog

## 0.6.1 — 2026-10-23

- Pin the panel's release tag `v2.2.3` (commit
  `28f4ccb13603eac5f670bb53fdbafaecdd64868c`, SHA-256
  `b7c31042737f75c3985eab9d1db49738344f331efc5f0af48ec5312c649881f3`), 307
  operations; nothing is added, removed or renamed since `v2.2.0`.
- The server settings carry the tool ports of E46 (panel 2.2.1 or later):
  `MailSettings` answers `webmail_port` and `webmail_link`, `DatabasesSettings`
  answers `db_admin_port`, and `server.updateServerSettings` takes
  `webmail_port`, `webmail_link` (`port` or `domain`) and `db_admin_port`.
  An older panel leaves them out of its answer and refuses them in a change
  (`422`).
- The `comment` of `server.addReservedPorts`, `server.allocatePorts` and
  `server.reservePort` allows plain spaces only, no tabs or line breaks
  (panel 2.2.3); the TypeScript types do not change.
- Minimum ArcPanel version: `2.0.0`. No hand-written code changes.

## 0.6.0 — 2026-10-17

- Add the REST API v2 additions for ArcPanel Fleet (E43, panel 2.2.0 or later):
  the cross-user lists `webDomains.listAllWebDomains`,
  `databases.listAllDatabases`, `cron.listAllCronJobs`,
  `nodejsApps.listAllNodeApps` and `backups.listAllBackups` (with `user`,
  `updated_since`, `limit` and `offset`, and `meta.as_of`, `meta.users` and
  `meta.changed_users`), the `requests` namespace with `getRequest` for the
  request journal, and `server.getServiceLogs`. `getMe` answers `server_id`,
  `key_expires_at` and `key_allowed_ips`; `createAccessKey` takes
  `allowed_ips` and `expires_at`. `GET /access-key-sets` offers the
  `v2-observe` monitoring set on such a panel.
- `CronJob`, `Backup` and `NodeApp` carry `user`.
- **Type change:** the live fields of `NodeApp` (`runtime`, `status`, `online`,
  `reason`, `pid`, `cpu`, `memory_mb`, `restarts`, `uptime_seconds`) are now
  typed `… | null`, because `listAllNodeApps` reads the app records without
  asking pm2. `getNodeApp` and `listNodeApps` answer them as before; code that
  uses them under `strictNullChecks` needs a null check.
- Panel document: tag `v2.2.0` (commit
  `cadd33f050e2965ab1611c80bc8ea4d9fef4cf8e`, the release merge of the
  `develop` commit `4b0abe7`; SHA-256
  `508d5a195a484bd3548e3cca946e520243020d5bc9e007124fb3892e682bf1fe`), 307
  operations; nothing is removed or renamed. Against an older panel the new
  operations answer `404`.
- Minimum ArcPanel version: `2.0.0`. No hand-written code changes.

## 0.5.0 — 2026-10-17

- Add the `malwareScan` namespace for the malware scan of the panel (E25 batch 1,
  panel 2.1.1 or later): `getMalwareSummary`, `listMalwareFindings`,
  `ignoreMalwareFinding`, `quarantineMalwareFinding`, `listMalwareIgnores`,
  `deleteMalwareIgnore`, `listMalwareQuarantine`, `deleteMalwareQuarantine`,
  `restoreMalwareQuarantine`, `listMalwareScans` and `startMalwareScan`.
- Add the `appProcesses` namespace for app processes on systemd units (E42,
  panel 2.1.3 or later): `getAppProcessPresets`, `listAppProcesses`,
  `createAppProcess`, `getAppProcess`, `updateAppProcess`, `deleteAppProcess`,
  `getAppProcessEnv`, `setAppProcessEnv`, `getAppProcessLogs`,
  `reloadAppProcess`, `restartAppProcess`, `startAppProcess`, `stopAppProcess`,
  `startAppProcessTask` and `getAppProcessTask`.
- Panel document: release tag `v2.1.3` (commit
  `2545e86336ce482868fb308babf10713b931561d`, SHA-256
  `5c93574fcfbaf681a9f70d80a4396da553302d23262fc711636e42509bdcf001`), 300
  operations; the change is additive, nothing is removed or renamed. Against an
  older panel the new operations answer `404`.
- Minimum ArcPanel version: `2.0.0`. No hand-written code changes; nothing to migrate.

## 0.4.0 — 2026-10-12

- Add the PHP Manager of the panel (E41) to the `server` namespace: versions
  (`listPhpVersions`, `getPhpVersion`, `installPhpVersion`, `removePhpVersion`),
  extensions (`listPhpExtensions`, `setPhpExtension`, `removePhpExtension`),
  the `php.ini` of PHP-FPM and of the command line (`getPhpIni`,
  `replacePhpIni`, `updatePhpIniValues`, `listPhpIniBackups`,
  `restorePhpIniBackup`) and PHP-FPM profiles (`listPhpProfiles`,
  `createPhpProfile`, `getPhpProfile`, `updatePhpProfile`, `deletePhpProfile`).
- Add `webDomains.getWebDomainPhp` and `webDomains.setWebDomainPhp`: the PHP
  version and PHP-FPM profile of a web domain, within its package.
- Packages carry `php` (`versions`, `profiles`, `default_profile`).
- Panel document: commit `904517373ffbe1c0b6290c7303900b2386bfdced` of `develop` (no tag yet), 274 operations;
  the change is additive. The new operations need a panel with E41 (after
  `v2.0.0-alpha.4`); against an older panel they answer `404`.
- Minimum ArcPanel version: `2.0.0`. No hand-written code changes; nothing to migrate.

## 0.3.0 — 2026-10-09

- First release on npm; 0.1.0 and 0.2.0 were never published, their changes
  are part of this release.
- Add the `secrets` namespace for the secret store of the panel (E38):
  `listSecrets`, `createSecret`, `getSecret`, `updateSecret`, `deleteSecret`,
  `rollbackSecret` and `putSecretValue`. No answer carries a secret value.
- The secret answers that restart apps carry `failed`, the running apps that did
  not restart.
- Panel document: tag `v2.0.0-alpha.1` (commit
  `e795590a811207eac4e3a0fbad307677bc2d4694`), the first pinned to a tag. It
  also fixes the patterns of the secret name and of the Node.js app path and
  start file, which matched nothing in earlier documents. The secret operations
  take the name as listed (`/shop/db`); the SDK encodes it.
- Minimum ArcPanel version: `2.0.0`. No hand-written code changes; nothing to migrate.

## 0.2.0 — not published

- Add `webDomains.getWebDomainLogs` (`GET /users/{user}/web-domains/{domain}/logs`):
  the last lines of the error or access log of a web domain (E37 M0).
- Fix the parameter types of operations with optional query parameters: their
  query fields (for example `limit`, `lines`, `type`) were dropped from the
  method input type.
- Panel document: commit `476a45cb8f637135d0207ecf4314f46ad9f79fa0` (no tag yet).
- Minimum ArcPanel version: `2.0.0`. No hand-written code changes; nothing to migrate.

## 0.1.0 — not published

- Add all 247 typed REST API v2 methods, generated operation metadata and error
  guards, authentication, custom CA support, request hooks, opt-in retries,
  pagination, dry runs, task waiting, resumed uploads and streamed downloads.
- Support Node.js 22 and later, with ESM, CommonJS and declarations.
- Panel document: commit `f3fbf3ecdaaefd8a4eb929701aeb3409b028f35e` (no tag yet).
- Minimum ArcPanel version: `2.0.0`.
- No previous SDK API to migrate. Publication is pending a panel pre-release
  tag, npm trusted-publisher setup and a PM/PL request.
