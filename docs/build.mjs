// Builds docs/index.html (one self-contained page: every component, a live output per snippet, the API tables)
// and a README.md in every component folder, from the library's own sources and docs/pages.ts.
// Run after `npm run build` (it renders dist/): `npm run docs`.
import { build } from 'esbuild';
import * as sass from 'sass';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const root = resolve('.');
const lib = join(root, 'projects/ui-components');
const fesm = join(root, 'dist/ui-components/fesm2022');
const version = JSON.parse(readFileSync(join(lib, 'package.json'), 'utf8')).version;

/** @borassoft/ui-components[/entry] straight from dist/, so no node_modules link is needed. */
const uiAlias = { name: 'ui-alias', setup(b) {
  b.onResolve({ filter: /^@borassoft\/ui-components(\/[a-z]+)?$/ }, a => {
    const entry = a.path.split('/')[2];
    return { path: `${fesm}/borassoft-ui-components${entry ? '-' + entry : ''}.mjs` };
  });
} };

// Prose for Odysseas's docs never carries an em dash.
const prose = s => s.replace(/\s*—\s*/g, ' - ').trim();

// ---------------------------------------------------------------- API from the sources
/** The text of the JSDoc block, without its code examples; bullets and `term  description` rows become list items. */
function docText(block) {
  const lines = block.replace(/^\/\*\*|\*\/$/g, '').split('\n').map(l => l.replace(/^\s*\* ?/, ''));
  const out = [];
  let fence = false;
  for (const l of lines) {
    if (l.trim().startsWith('```')) { fence = !fence; continue; }
    const code = /^\s{2,}(<|\{|\[|@|\w+\(|\w+ = |provide|inject|const |import )|="|=>\s*`/.test(l) && /^\s{2,}/.test(l);
    if (fence || code || !l.trim()) { if (!fence && !code) out.push('\n\n'); continue; }
    const row = l.match(/^\s{2,}([\w-]+)\s{2,}(.+)$/);
    if (row) out.push(`\n- \`${row[1]}\`: ${row[2].trim()}`);
    else if (/^\s*-\s/.test(l)) out.push('\n- ' + l.replace(/^\s*-\s/, '').trim());
    else out.push(l.trim());
  }
  return prose(out.join(' ').replace(/<\/?code>/g, '`').replace(/(?<!`)<(\/?[a-z][\w-]*)>(?!`)/g, '`<$1>`').replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\s*:\s*$/, '.'))
    .replace(/\n{3,}/g, '\n\n').replace(/^\n+|\n+$/g, '');
}

/** `{ … }` / `( … )` aware split of the first top-level argument. */
function firstArg(args) {
  let depth = 0;
  for (let i = 0; i < args.length; i++) {
    const c = args[i];
    if ('([{<'.includes(c)) depth++;
    else if (')]}>'.includes(c)) depth--;
    else if (c === ',' && depth === 0) return args.slice(0, i).trim();
  }
  return args.trim();
}

function inferType(def) {
  if (/^(true|false)$/.test(def)) return 'boolean';
  if (/^-?\d/.test(def)) return 'number';
  if (/^['`]/.test(def)) return 'string';
  if (def.startsWith('[')) return 'array';
  return def ? 'unknown' : '';
}

function extractApi(file) {
  const src = readFileSync(join(lib, file), 'utf8');
  const decorator = src.search(/^@(Component|Injectable|Directive|Pipe)\(/m);
  const head = src.slice(0, decorator);
  const docs = [...head.matchAll(/\/\*\*[\s\S]*?\*\//g)];
  const api = {
    cls: (src.slice(decorator).match(/export class (\w+)/) ?? [])[1] ?? '',
    selector: (src.match(/selector:\s*'([^']+)'/) ?? [])[1] ?? '',
    doc: docs.length ? docText(docs.at(-1)[0]) : '',
    inputs: [], outputs: [], methods: [], slots: [],
  };
  const body = src.slice(src.indexOf('{', src.indexOf('export class', decorator)) + 1).split('\n');
  let pending = '';
  for (let i = 0; i < body.length; i++) {
    const line = body[i];
    const t = line.trim();
    if (/^\/\*\*/.test(t)) {
      let block = t;
      while (!block.includes('*/')) block += '\n' + body[++i].trim();
      pending = docText(block);
      continue;
    }
    if (!/^ {2}\S/.test(line)) continue;   // class members only (2-space indent)
    let m;
    if ((m = t.match(/^(?:readonly )?(\w+) = input(\.required)?(?:<(.+?)>)?\((.*)\);$/))) {
      const def = m[2] ? '' : firstArg(m[4]);
      api.inputs.push({ name: m[1], type: m[3] ? firstArg(m[3]) : inferType(def), def, required: !!m[2], doc: pending });
    } else if ((m = t.match(/^@Input\((.*?)\)\s*(?:set (\w+)\((?:\w+): (.+?)\)|(\w+)(\?)?(?:: ([^=;]+))?(?: = (.+?))?;)/))) {
      const name = m[2] ?? m[4];
      const def = m[7] ?? '';
      api.inputs.push({ name, type: (m[3] ?? m[6] ?? inferType(def)).trim(), def, required: /required:\s*true/.test(m[1]), doc: pending });
    } else if ((m = t.match(/^(?:readonly )?(\w+) = output(?:<(.+?)>)?\(\);$/))) {
      api.outputs.push({ name: m[1], type: m[2] ?? 'void', def: '', required: false, doc: pending });
    } else if ((m = t.match(/^(?:async )?(\w+)(<[^>]+>)?\((.*?)\)(?:: (.+?))? \{/)) && !/^(constructor|ng[A-Z]\w*|if|for|while|switch|set|get)$/.test(m[1])) {
      api.methods.push({ name: m[1], type: `${m[1]}${m[2] ?? ''}(${m[3]})${m[4] ? ': ' + m[4] : ''}`, def: '', required: false, doc: pending });
    } else if ((m = t.match(/^(?:readonly )?(\w+) = (?:computed|signal)/)) && /^readonly /.test(t)) {
      api.methods.push({ name: m[1], type: `${m[1]}()  (signal)`, def: '', required: false, doc: pending });
    }
    if (!t.startsWith('@') || t.includes(')')) pending = '';
  }
  const html = join(lib, file.replace(/\.ts$/, '.html'));
  if (existsSync(html)) {
    api.slots = [...new Set([...readFileSync(html, 'utf8').matchAll(/<ng-content(?:\s+select="([^"]+)")?/g)].map(x => x[1] ?? '(default)'))];
  }
  return api;
}

// ---------------------------------------------------------------- the catalogue (docs/pages.ts) for node
const pagesOut = join(root, 'out-tsc/docs-pages.mjs');
await build({
  stdin: { contents: "import '@angular/compiler'; export { PAGES } from './docs/pages';", resolveDir: root, loader: 'ts' },
  outfile: pagesOut, bundle: true, platform: 'node', format: 'esm', plugins: [uiAlias], logLevel: 'error', tsconfig: 'tsconfig.json',
  banner: { js: "import { createRequire } from 'module'; const require = createRequire(import.meta.url);" },
});
const { PAGES } = await import('file://' + pagesOut + '?' + Date.now());

const API = Object.fromEntries(PAGES.filter(p => p.file).map(p => [p.file, extractApi(p.file)]));

// ---------------------------------------------------------------- index.html
const css = sass.compile(join(root, 'docs/docs.scss'), {
  loadPaths: [join(lib, 'src/lib/styles'), join(root, 'node_modules')], style: 'compressed', quietDeps: true, logger: sass.Logger.silent,
}).css;
const js = await build({
  entryPoints: [join(root, 'docs/main.ts')], bundle: true, write: false, format: 'iife', platform: 'browser', target: 'es2022',
  minify: true, legalComments: 'none', plugins: [uiAlias], logLevel: 'error', tsconfig: 'tsconfig.json',
  define: { DOCS_API: JSON.stringify(API), DOCS_VERSION: JSON.stringify(version), ngDevMode: 'false' },
});
const page = readFileSync(join(root, 'docs/index.template.html'), 'utf8')
  .replace('/*CSS*/', () => css)
  .replace('/*JS*/', () => js.outputFiles[0].text.replace(/<\/script/gi, '<\\/script'));
writeFileSync(join(root, 'docs/index.html'), page);

// ---------------------------------------------------------------- one README.md per component folder
const dedent = s => s.replace(/^\n+|\s+$/g, '');
const cell = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (heads, rows) => rows.length
  ? `| ${heads.join(' | ')} |\n|${heads.map(() => '---').join('|')}|\n${rows.map(r => `| ${r.map(cell).join(' | ')} |`).join('\n')}\n` : '';
const tick = s => s ? '`' + s + '`' : '';

const written = [];
for (const p of PAGES) {
  const api = p.file ? API[p.file] : null;
  const importFrom = p.entry === 'core' ? '@borassoft/ui-components' : `@borassoft/ui-components/${p.entry}`;
  let md = `# ${p.title}\n\n`;
  if (api) md += `${[api.selector && `Selector: \`<${api.selector}>\``, `Class: \`${api.cls}\``, `Import: \`import { ${api.cls} } from '${importFrom}';\``].filter(Boolean).join('  \n')}\n\n`;
  else md += `Import from \`${importFrom}\`.\n\n`;
  if (api?.doc) md += `## What it does\n\n${api.doc}\n\n`;
  md += `## Features\n\n${p.demos.map(d => `- ${prose(d.t)}`).join('\n')}\n\n`;
  for (const d of p.demos) {
    md += `### ${prose(d.t)}\n\n\`\`\`html\n${dedent(d.html)}\n\`\`\`\n\n`;
    if (d.ts) md += `\`\`\`ts\n${dedent(d.ts)}\n\`\`\`\n\n`;
  }
  if (api) {
    let ref = '';
    ref += api.inputs.length ? `### Inputs\n\n${table(['Name', 'Type', 'Default', 'Description'], api.inputs.map(i => [tick(i.name) + (i.required ? ' (required)' : ''), tick(i.type), tick(i.def), i.doc]))}\n` : '';
    ref += api.outputs.length ? `### Outputs\n\n${table(['Name', 'Payload', 'Description'], api.outputs.map(o => [tick(o.name), tick(o.type), o.doc]))}\n` : '';
    ref += api.methods.length ? `### Methods\n\n${table(['Name', 'Signature', 'Description'], api.methods.map(o => [tick(o.name), tick(o.type), o.doc]))}\n` : '';
    ref += api.slots.length ? `### Content slots\n\n${api.slots.map(s => `- ${tick(s)}`).join('\n')}\n\n` : '';
    if (ref) md += `## API\n\n${ref}`;
  }
  md += `Live output of every snippet: \`docs/index.html#${p.id}\`.\n`;
  const out = join(lib, p.file ? dirname(p.file) : 'src/lib', 'README.md');
  writeFileSync(out, md);
  written.push(out.slice(root.length + 1));
}

// ---------------------------------------------------------------- the root README's component index
const groups = { buttons: 'Buttons', display: 'Display', feedback: 'Feedback', grid: 'Grid', inputs: 'Inputs', layout: 'Layout', calendar: 'Calendar', core: 'Core' };
const index = Object.entries(groups).map(([entry, label]) => {
  const links = PAGES.filter(p => p.entry === entry).map(p => `[${p.title}](projects/ui-components/${p.file ? dirname(p.file) : 'src/lib'}/README.md)`);
  return links.length ? `| ${label} | ${links.join(' · ')} |` : '';
}).filter(Boolean).join('\n');
const readme = join(root, 'README.md');
writeFileSync(readme, readFileSync(readme, 'utf8').replace(/(<!-- docs:start -->\n)[\s\S]*?(<!-- docs:end -->)/,
  (_, a, b) => `${a}| Entry | Components |\n|---|---|\n${index}\n${b}`));

console.log(`docs/index.html (${(page.length / 1024 / 1024).toFixed(2)} MB), ${PAGES.length} pages, ${PAGES.reduce((n, p) => n + p.demos.length, 0)} snippets`);
console.log(`${written.length} README.md files`);
