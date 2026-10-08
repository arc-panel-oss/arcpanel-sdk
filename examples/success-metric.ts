// The executable success metric uses isolated test accounts and always cleans up.
// See test/e2e/README.md for setup. Do not point it at a customer panel.
import { execFileSync } from 'node:child_process';
if (process.env.WSL_DISTRO_NAME !== 'arcpanel-test')
  throw new Error('Run in arcpanel-test only');
execFileSync('bash', ['test/e2e/run.sh'], { stdio: 'inherit' });
