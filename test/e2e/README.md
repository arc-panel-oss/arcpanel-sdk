# E35 end-to-end test

Only run in the WSL distro `arcpanel-test`, as root. Demo accounts, production
panels and existing credentials are never used. The scripts create an isolated
administrator, two resellers and their customers; three `v2-write` keys; and
temporary packages. `run.sh` always invokes teardown, including after failure.

From Windows PowerShell, with the SDK checkout using LF:

```powershell
wsl.exe -d arcpanel-test -u root -- bash /mnt/d/project/arcpanel/arcpanel-sdk/test/dev-sync.sh
wsl.exe -d arcpanel-test -u root --cd /root/arcpanel-sdk-e35 -- npm ci
wsl.exe -d arcpanel-test -u root --cd /root/arcpanel-sdk-e35 -- bash test/e2e/run.sh
```

The SDK's own sync script strips CRLF and applies Linux permissions in the
isolated `/root/arcpanel-sdk-e35` directory. It excludes credentials and runtime
dependencies. Panel code must be synced separately through the panel's
`test/dev-sync.sh` when it changes.

`setup.sh` writes keys directly into `test/e2e/.env.e2e`, and saves the public
panel certificate to `panel-ca.pem`, with root-only permissions. Node loads the
file without printing it. Do not open it, pass keys on a command line, or enable
shell tracing. E2E is skipped by `npm run test:e2e` when `ARCPANEL_E2E_ENDPOINT`
is absent, and refuses a configured environment outside this test distro.

The installed certificate names `panel.arcpanel.test`; setup adds a temporary
loopback hosts entry and uses that hostname instead of `localhost` to verify
the SAN as well as the custom CA. Teardown removes that entry, restores the API
settings, deletes accounts (and their keys), and removes generated credentials.
Run `bash test/e2e/teardown.sh` after an interrupted process.

The success metric creates a package, user and HTTPS domain; waits for a backup
queue task; checks a dry run against state before and after; and verifies the
typed `E_NOTEXIST` for reseller A reading reseller B's customer. `test:types`
independently proves incorrect fields and parameters cannot compile.
