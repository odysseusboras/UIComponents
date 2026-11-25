// CLAUDE.md rules 10, 14 and 15: the file trio, the docs in three places, release notes for the current version.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname } from 'node:path';

const lib = 'projects/ui-components';
const read = f => readFileSync(f, 'utf8');
const readme = read('README.md');
const docs = read('docs/index.html');
const errors = [];

for (const rel of readdirSync(lib, { recursive: true }).filter(f => f.endsWith('.component.ts'))) {
  const file = `${lib}/${rel.replaceAll('\\', '/')}`;
  const base = file.slice(0, -3);
  const dir = dirname(file);
  const src = read(file);
  const selector = src.match(/selector:\s*'([^']+)'/)?.[1];
  const missing = [
    !existsSync(`${base}.html`) && 'no .html',
    !existsSync(`${base}.scss`) && 'no .scss',
    /^\s*(template|styles):/m.test(src) && 'inline template / styles',
    !existsSync(`${dir}/README.md`) && 'no README.md (add its page to docs/pages.ts, then npm run docs)',
    !readme.includes(`${dir}/README.md`) && 'not in the root README index (npm run docs)',
    !readme.includes(`<${selector}>`) && `no <${selector}> in the root README "What's in it" table`,
    !docs.includes(selector) && 'no snippet in docs/index.html (docs/pages.ts, then npm run docs)',
  ].filter(Boolean);
  if (missing.length) errors.push(`${file}: ${missing.join('; ')}`);
}

const { version } = JSON.parse(read(`${lib}/package.json`));
if (!read('RELEASE_NOTES.md').includes(`\n## ${version} `)) errors.push(`RELEASE_NOTES.md: no "## ${version} (date)" entry`);

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`docs check ok (${version})`);
