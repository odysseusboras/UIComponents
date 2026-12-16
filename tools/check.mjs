// Builds the tools/check-grid-*.ts runtime checks against dist/ and runs them (server-side render, no browser).
import { build } from 'esbuild';
import { mkdirSync, symlinkSync, unlinkSync, rmdirSync } from 'node:fs';
import { resolve } from 'node:path';

// The link is re-made on every run, never reused, so the runtime checks always run against the
// dist that was just built. Removing it is the fiddly part on Windows: a junction left by an
// earlier checkout or another machine points at a dist path that no longer exists, and then
// existsSync (which FOLLOWS the link) says missing, lstat can throw, and rmSync with force
// looks at the dangling TARGET, finds nothing and reports success without touching the entry.
// So: unlink it as a file link, rmdir it as a directory junction, ignore both failures, link.
const link = resolve('node_modules/@borassoft/ui-components');
try { unlinkSync(link); } catch { }
try { rmdirSync(link); } catch { }
mkdirSync(resolve('node_modules/@borassoft'), { recursive: true });
symlinkSync(resolve('dist/ui-components'), link, 'junction');
for (const name of ['check-grid-filters', 'check-grid-persistence']) {
  const outfile = resolve(`out-tsc/${name}.mjs`);
  await build({
    entryPoints: [`tools/${name}.ts`], outfile, bundle: true, platform: 'node', format: 'esm',
    packages: 'external', tsconfig: 'tsconfig.json', logLevel: 'error',
  });
  await import('file://' + outfile);
}
