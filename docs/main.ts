// The docs page: a static shell (sidebar, headings, code, API tables) with every demo rendered live by Angular (JIT).
import 'zone.js';
import '@angular/compiler';
import { ApplicationRef, Component, ComponentRef, Type, createComponent, provideZoneChangeDetection } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { CommonModule, LocationStrategy } from '@angular/common';
import { MockLocationStrategy } from '@angular/common/testing';
import { HttpRequest, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import * as core from '@borassoft/ui-components';
import * as buttons from '@borassoft/ui-components/buttons';
import * as display from '@borassoft/ui-components/display';
import * as feedback from '@borassoft/ui-components/feedback';
import * as grid from '@borassoft/ui-components/grid';
import * as inputs from '@borassoft/ui-components/inputs';
import * as layout from '@borassoft/ui-components/layout';
import * as calendar from '@borassoft/ui-components/calendar';
import { Ctx } from './ctx';
import { PAGES, Page } from './pages';
import { DOCS_TEXTS } from './texts';

interface ApiMember { name: string; type: string; def: string; required: boolean; doc: string }
interface Api { cls: string; selector: string; doc: string; inputs: ApiMember[]; outputs: ApiMember[]; slots: string[]; methods: ApiMember[] }
declare const DOCS_API: Record<string, Api>;
declare const DOCS_VERSION: string;

const ENTRIES: Record<string, string> = {
  buttons: 'Buttons', display: 'Display', feedback: 'Feedback', grid: 'Grid', inputs: 'Inputs', layout: 'Layout', calendar: 'Calendar', core: 'Core',
};
const MODULES = { core, buttons, display, feedback, grid, inputs, layout, calendar };

/** Every standalone component, directive and pipe the library exports: each demo may use any of them. */
const LIB = Object.values(MODULES).flatMap(m => Object.values(m))
  .filter((x): x is Type<unknown> => typeof x === 'function' && ['ɵcmp', 'ɵdir', 'ɵpipe'].some(k => Object.prototype.hasOwnProperty.call(x, k)));
const IMPORTS = [CommonModule, FormsModule, ReactiveFormsModule, ...LIB];

/** The export button's API, stubbed: a CSV of the grid's own query. */
const exportStub = (req: HttpRequest<unknown>, next: (r: HttpRequest<unknown>) => any) => {
  if (!req.url.startsWith('/api/people/export')) return next(req);
  const q = new URL(req.urlWithParams, location.origin).searchParams;
  const cols = JSON.parse(q.get('columns') ?? '[]') as { header: string }[];
  const csv = `${cols.map(c => c.header).join(';')}\n# $filter=${q.get('$filter') ?? ''} $orderby=${q.get('$orderby') ?? ''}\n`;
  return of(new HttpResponse({ status: 200, body: new Blob([csv], { type: 'text/csv' }) }));
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const prose = (s: string) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n+- /g, '<br>• ').replace(/\n\n/g, '<br>').replace(/\n/g, ' ');
const dedent = (s: string) => s.replace(/^\n+|\s+$/g, '');

/** Minimal highlighting: one tokenising regex per language, gaps escaped as plain text. */
const HTML_RE = /(\{\{[\s\S]*?\}\})|(@(?:if|else|for|switch|case|empty)\b)|(<\/?)([\w-]+)|([\[(#*]?[\w.$-]+[\])]?)(?==")|("[^"]*")/g;
const TS_RE = /(\/\/.*$)|('[^'\n]*'|`[^`]*`)|\b(import|from|export|const|new|return|this|inject|providers|provide|useValue|useFactory|satisfies|async|await)\b/gm;
function highlight(code: string, lang: 'html' | 'ts'): string {
  const re = lang === 'html' ? HTML_RE : TS_RE;
  const cls = lang === 'html' ? ['hl-i', 'hl-k', '', 'hl-t', 'hl-a', 'hl-s'] : ['hl-c', 'hl-s', 'hl-k'];
  let out = '', last = 0;
  for (const m of code.matchAll(re)) {
    out += esc(code.slice(last, m.index));
    m.slice(1).forEach((g, i) => { if (g !== undefined) out += cls[i] ? `<span class="${cls[i]}">${esc(g)}</span>` : esc(g); });
    last = m.index! + m[0].length;
  }
  return out + esc(code.slice(last));
}

function codeBlock(code: string, lang: 'html' | 'ts'): string {
  return `<div class="docs-code"><button class="docs-copy" type="button" title="Copy">Copy</button><span class="docs-lang">${lang}</span><pre><code>${highlight(dedent(code), lang)}</code></pre></div>`;
}

function apiTables(api: Api): string {
  const rows = (list: ApiMember[], withDefault: boolean) => list.map(m =>
    `<tr><td><code>${esc(m.name)}</code>${m.required ? '<span class="docs-req">required</span>' : ''}</td><td><code>${esc(m.type)}</code></td>${withDefault ? `<td><code>${esc(m.def)}</code></td>` : ''}<td>${prose(m.doc)}</td></tr>`).join('');
  let html = '';
  if (api.inputs.length) html += `<h3>Inputs</h3><table class="docs-api"><thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead><tbody>${rows(api.inputs, true)}</tbody></table>`;
  if (api.outputs.length) html += `<h3>Outputs</h3><table class="docs-api"><thead><tr><th>Name</th><th>Payload</th><th>Description</th></tr></thead><tbody>${rows(api.outputs, false)}</tbody></table>`;
  if (api.methods.length) html += `<h3>Methods</h3><table class="docs-api"><thead><tr><th>Name</th><th>Signature</th><th>Description</th></tr></thead><tbody>${rows(api.methods, false)}</tbody></table>`;
  if (api.slots.length) html += `<h3>Content slots</h3><table class="docs-api"><thead><tr><th>Selector</th></tr></thead><tbody>${api.slots.map(s => `<tr><td><code>${esc(s)}</code></td></tr>`).join('')}</tbody></table>`;
  return html;
}

function pageHtml(p: Page): string {
  const api = p.file ? DOCS_API[p.file] : undefined;
  const entry = p.entry === 'core' ? '@borassoft/ui-components' : `@borassoft/ui-components/${p.entry}`;
  const head = `<p class="docs-crumb">${ENTRIES[p.entry]}</p><h1>${esc(p.title)}</h1>`
    + (api?.doc ? `<p class="docs-lede">${prose(api.doc)}</p>` : '')
    + (api ? `<div class="docs-meta">${api.selector ? `<span><b>Selector</b> <code>&lt;${api.selector}&gt;</code></span>` : ''}<span><b>Class</b> <code>${api.cls}</code></span><span><b>Import</b> <code>${entry}</code></span></div>` : `<div class="docs-meta"><span><b>Import</b> <code>${entry}</code></span></div>`);
  const demos = p.demos.map((d, i) => `<section class="docs-demo" id="${p.id}-${i}"><h2>${esc(d.t)}</h2><div class="docs-output" data-demo="${i}"></div>${codeBlock(d.html, 'html')}${d.ts ? codeBlock(d.ts, 'ts') : ''}</section>`).join('');
  return `${head}${demos}${api ? `<section class="docs-demo"><h2>API</h2>${apiTables(api)}</section>` : ''}`;
}

const compiled = new Map<string, Type<unknown>>();
function demoComponent(p: Page, i: number): Type<unknown> {
  const key = `${p.id}-${i}`;
  let cmp = compiled.get(key);
  if (!cmp) {
    const d = p.demos[i];
    cmp = Component({ selector: `docs-${key}`, standalone: true, template: d.html, imports: IMPORTS, providers: d.providers ?? [] })(class extends Ctx {});
    compiled.set(key, cmp);
  }
  return cmp;
}

async function main(): Promise<void> {
  const app: ApplicationRef = await createApplication({ providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimations(),
    provideRouter([{ path: '**', children: [] }]),
    { provide: LocationStrategy, useClass: MockLocationStrategy },
    provideHttpClient(withInterceptors([exportStub])),
    core.provideUiDates(),
    { provide: core.UI_TRANSLATE, useValue: (k: string) => DOCS_TEXTS[k] ?? core.UI_DEFAULT_TEXTS[k] ?? k },
  ] });
  // The docs "page" lives at a detail URL so the breadcrumb trail and the active nav items have something to show.
  await app.injector.get(Router).navigateByUrl('/admin/companies/42');
  const themeService = app.injector.get(core.UiThemeService);

  const nav = document.getElementById('docs-nav')!;
  const main = document.getElementById('docs-main')!;
  const search = document.getElementById('docs-search') as HTMLInputElement;
  document.getElementById('docs-version')!.textContent = `v${DOCS_VERSION}`;
  document.getElementById('docs-theme')!.addEventListener('click', () => themeService.toggle());

  nav.innerHTML = Object.entries(ENTRIES).map(([entry, label]) => {
    const pages = PAGES.filter(p => p.entry === entry);
    return pages.length ? `<div class="docs-group"><h4>${label}</h4>${pages.map(p => `<a href="#${p.id}" data-id="${p.id}">${esc(p.title)}</a>`).join('')}</div>` : '';
  }).join('');
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    nav.querySelectorAll<HTMLAnchorElement>('a').forEach(a => (a.hidden = !!q && !a.textContent!.toLowerCase().includes(q)));
    nav.querySelectorAll<HTMLElement>('.docs-group').forEach(g => (g.hidden = !g.querySelector('a:not([hidden])')));
  });
  main.addEventListener('click', e => {
    const btn = (e.target as HTMLElement).closest('.docs-copy');
    if (!btn) return;
    navigator.clipboard?.writeText(btn.parentElement!.querySelector('code')!.textContent ?? '');
    btn.textContent = 'Copied';
    setTimeout(() => (btn.textContent = 'Copy'), 1200);
  });

  let refs: ComponentRef<unknown>[] = [];
  const show = () => {
    const id = location.hash.slice(1) || PAGES[0].id;
    const page = PAGES.find(p => p.id === id) ?? PAGES[0];
    refs.forEach(r => { app.detachView(r.hostView); r.destroy(); });
    refs = [];
    main.innerHTML = pageHtml(page);
    main.scrollTop = 0;
    window.scrollTo(0, 0);
    nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.dataset['id'] === page.id));
    document.title = `${page.title} · @borassoft/ui-components`;
    main.querySelectorAll<HTMLElement>('.docs-output').forEach(host => {
      const i = Number(host.dataset['demo']);
      try {
        const ref = createComponent(demoComponent(page, i), { environmentInjector: app.injector });
        host.appendChild(ref.location.nativeElement);
        app.attachView(ref.hostView);
        refs.push(ref);
      } catch (err) {
        host.innerHTML = `<pre class="docs-error">${esc(String((err as Error)?.stack ?? err))}</pre>`;
        console.error(err);
      }
    });
  };
  window.addEventListener('hashchange', show);
  show();
}

main().catch(err => {
  document.getElementById('docs-main')!.innerHTML = `<pre class="docs-error">${esc(String(err?.stack ?? err))}</pre>`;
  console.error(err);
});
