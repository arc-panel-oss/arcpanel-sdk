import { expectType, expectError, expectAssignable } from 'tsd';
import { createReadStream } from 'node:fs';
import {
  createClient,
  type components,
  type DryRunResult,
  type Operation,
  type Result,
  type Download,
  type UploadSource,
} from '../dist/index.js';
const client = createClient({
  endpoint: 'https://panel.example.test:8083',
  accessKeyId: 'test',
  secretKey: 'synthetic',
});
expectType<Promise<DryRunResult>>(
  client.webDomains.createWebDomain(
    { user: 'alice', body: { domain: 'example.test' } },
    { dryRun: true },
  ),
);
expectType<Promise<Result<'createWebDomain'>>>(
  client.webDomains.createWebDomain({
    user: 'alice',
    body: { domain: 'example.test' },
  }),
);
expectType<Promise<Operation<Result<'createBackup'>>>>(
  client.backups.createBackup({ user: 'alice' }),
);
expectType<Promise<Download>>(
  client.files.downloadFiles({ user: 'alice', body: { paths: ['web'] } }),
);
expectError(
  client.webDomains.createWebDomain({
    user: 'alice',
    body: { domian: 'example.test' },
  }),
);
expectError(client.users.getUser({ username: 'alice' }));
expectError(client.users.getUser({ user: 12 }));
expectError(
  client.files.cancelUpload(
    { user: 'alice', token: 'upload' },
    { dryRun: true },
  ),
);
expectError(
  client.files.uploadChunk({ user: 'alice', token: 'upload', index: 0 }),
);
expectError(client.users.createUser());
const iterator = client.paginate(client.users.listUsers, {});
for await (const user of iterator) expectType<string>(user.username);
expectAssignable<UploadSource>((start: number, end: number) =>
  createReadStream('synthetic-file', { start, end: end - 1 }),
);
// E37 §4.2: the logs of a web domain, typed query and lines
expectType<Promise<Result<'getWebDomainLogs'>>>(
  client.webDomains.getWebDomainLogs({
    user: 'alice',
    domain: 'example.test',
    type: 'access',
    lines: 50,
  }),
);
expectError(
  client.webDomains.getWebDomainLogs({
    user: 'alice',
    domain: 'example.test',
    type: 'debug',
  }),
);
// Panel 2.2.1 (E46): the tool ports of webmail and phpMyAdmin in the settings
type Schemas = components['schemas'];
expectType<number | null>({} as Schemas['MailSettings']['webmail_port']);
expectType<string | null>({} as Schemas['MailSettings']['webmail_link']);
expectType<number | null>({} as Schemas['DatabasesSettings']['db_admin_port']);
client.server.updateServerSettings({
  tab: 'mail',
  body: { webmail_port: 8086, webmail_link: 'port' },
});
client.server.updateServerSettings({
  tab: 'databases',
  body: { db_admin_port: null },
});
expectError(
  client.server.updateServerSettings({
    tab: 'mail',
    body: { webmail_link: 'subdomain' },
  }),
);
