import { execFileSync, spawn } from 'node:child_process';
import {
  readFileSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
  createReadStream,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import {
  createClient,
  isNotExist,
  ArcPanelConnectionError,
} from '../../src/index.js';

const endpoint = process.env.ARCPANEL_E2E_ENDPOINT;
it.skipIf(!endpoint)(
  'E35 success metric on arcpanel-test',
  async () => {
    if (
      process.env.WSL_DISTRO_NAME !== 'arcpanel-test' ||
      endpoint !== 'https://panel.arcpanel.test:8083'
    )
      throw new Error('E2E is limited to the isolated arcpanel-test server');
    const prefix = process.env.ARCPANEL_E2E_PREFIX!;
    if (!/^arcsdk\d+$/.test(prefix))
      throw new Error('Invalid test-account prefix');
    const ca = readFileSync('test/e2e/panel-ca.pem', 'utf8');
    const connect = (name: string) =>
      createClient({
        endpoint: endpoint!,
        accessKeyId: process.env[`ARCPANEL_E2E_${name}_ACCESS_KEY_ID`]!,
        secretKey: process.env[`ARCPANEL_E2E_${name}_SECRET_KEY`]!,
        ca,
        retry: { max: 3 },
      });
    const admin = connect('ADMIN');
    const reseller = connect('RESELLER_A');
    const credentials = {
      endpoint: endpoint!,
      accessKeyId: process.env.ARCPANEL_E2E_ADMIN_ACCESS_KEY_ID!,
      secretKey: process.env.ARCPANEL_E2E_ADMIN_SECRET_KEY!,
    };
    await expect(
      createClient(credentials).account.getMe(),
    ).rejects.toBeInstanceOf(ArcPanelConnectionError);
    expect(
      (
        await createClient({
          ...credentials,
          ca: Buffer.from(ca),
        }).account.getMe()
      ).data.user,
    ).toBe(prefix + 'adm');
    expect(
      (
        await createClient({
          ...credentials,
          insecureSkipTlsVerify: true,
        }).account.getMe()
      ).data.user,
    ).toBe(prefix + 'adm');
    const user = prefix + 'run';
    const packageName = prefix + '-metric';
    const domain = prefix + '.example.test';
    const directory = mkdtempSync(join(tmpdir(), 'arcsdk-e35-'));
    let queue: ReturnType<typeof spawn> | undefined;
    try {
      await admin.packages.createPackage({
        body: { name: packageName, limits: { web_domains: 3, disk_mb: null } },
      });
      await admin.users.createUser({
        body: {
          username: user,
          password: 'SyntheticE35Password123',
          email: user + '@example.invalid',
          name: 'SDK E2E',
          package: packageName,
        },
      });
      await admin.webDomains.createWebDomain({
        user,
        body: { domain, dns: false, mail: false },
      });
      execFileSync(
        'openssl',
        [
          'req',
          '-x509',
          '-newkey',
          'rsa:2048',
          '-nodes',
          '-days',
          '2',
          '-subj',
          `/CN=${domain}`,
          '-keyout',
          join(directory, 'key.pem'),
          '-out',
          join(directory, 'cert.pem'),
        ],
        { stdio: 'ignore' },
      );
      await admin.webDomains.setWebDomainSsl({
        user,
        domain,
        body: {
          certificate: readFileSync(join(directory, 'cert.pem'), 'utf8'),
          key: readFileSync(join(directory, 'key.pem'), 'utf8'),
          force: true,
        },
      });
      const state = await admin.webDomains.getWebDomain({ user, domain });
      expect(state.data.ssl).toMatchObject({ enabled: true });
      const planned = await admin.webDomains.setWebDomainSsl(
        { user, domain, body: { hsts: true } },
        { dryRun: true },
      );
      expect(planned.data.dry_run).toBe(true);
      expect(planned.data.steps.length).toBeGreaterThan(0);
      expect(await admin.webDomains.getWebDomain({ user, domain })).toEqual(
        state,
      );
      const bytes = Buffer.alloc(8 * 1024 * 1024, 42);
      const fixture = join(directory, 'upload.bin');
      writeFileSync(fixture, bytes);
      const folder = `web/${domain}/public_html`;
      await admin.uploadFile({
        user,
        path: folder,
        name: 'upload.bin',
        size: bytes.length,
        modifiedAt: Date.now(),
        source: (start, end) =>
          createReadStream(fixture, { start, end: end - 1 }),
      });
      const downloaded = await admin.files.downloadFiles({
        user,
        body: { paths: [`${folder}/upload.bin`] },
      });
      expect(
        Buffer.from(await new Response(downloaded.body).arrayBuffer()),
      ).toEqual(bytes);
      await admin.uploadFile({
        user,
        path: folder,
        name: 'empty.bin',
        size: 0,
        source: new Blob([]),
      });
      const backup = await admin.backups.createBackup({ user });
      expect(backup.queued).toBe(true);
      queue = spawn('/usr/local/arcpanel/bin/v-update-sys-queue', ['backup'], {
        stdio: 'ignore',
      });
      const finished = await backup.wait({ timeout: 600000 });
      expect(finished).toMatchObject({
        queued: true,
        task: { status: 'succeeded', exit_code: 0 },
      });
      try {
        await reseller.users.getUser({ user: prefix + 'cb' });
        throw new Error('Cross-reseller access unexpectedly succeeded');
      } catch (error) {
        expect(isNotExist(error)).toBe(true);
        if (isNotExist(error)) {
          expect(error.status).toBe(404);
          expect(error.code).toBe('E_NOTEXIST');
        }
      }
    } finally {
      queue?.kill();
      rmSync(directory, { recursive: true, force: true });
      await admin.users.deleteUser({ user });
      await admin.packages.deletePackage({ package: packageName });
    }
  },
  660000,
);
