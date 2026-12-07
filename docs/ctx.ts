// The data every demo template binds to. Each demo is a component that extends Ctx with the demo's
// snippet as its template, so the code on the page is exactly what renders.
import { Directive, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { SelectOption, UiThemeService, uiPeriodRange, uiStoredPeriod, emailListValidator, firstError, matchingFields, passwordStrength, strongPassword } from '@borassoft/ui-components';
import { activeTone } from '@borassoft/ui-components/display';
import { OdataSource, PageQuery, SOFT_DELETE_STATUS_OPTIONS, softDeleteClauseBuilder } from '@borassoft/ui-components/grid';
import { UiConfirmService, UiLoadingService, UiNotificationService } from '@borassoft/ui-components/feedback';
import { UiCalendarEvent } from '@borassoft/ui-components/calendar';
import { UiTourStep, WizardStep } from '@borassoft/ui-components/layout';

export interface Person { id: string; name: string; email: string; country: string; role: string; joined: string; isDeleted: boolean }

const NAMES = ['Maria Papadopoulou', 'Nikos Georgiou', 'Eleni Dimitriou', 'Giorgos Ioannou', 'Sofia Nikolaou', 'Kostas Christou',
  'Anna Vlachou', 'Dimitris Pappas', 'Katerina Oikonomou', 'Yannis Alexiou', 'Despina Makri', 'Petros Lambrou',
  'Ioanna Karra', 'Stavros Rigas', 'Christina Zervou', 'Alexandros Doukas', 'Vasiliki Petrou', 'Manolis Kyriakou',
  'Theodora Sideri', 'Spyros Antoniou', 'Georgia Mavridou', 'Andreas Kosmas', 'Irini Galani', 'Michalis Raptis'];
const COUNTRIES = ['GR', 'FR', 'DE', 'IT', 'ES'];
const ROLES = ['Admin', 'Editor', 'Viewer'];

/** One in-memory table shared by every grid demo, so delete / restore survive a reload. */
const PEOPLE: Person[] = NAMES.map((name, i) => ({
  id: String(i + 1), name,
  email: name.toLowerCase().replace(' ', '.') + '@example.com',
  country: COUNTRIES[i % 5], role: ROLES[i % 3],
  joined: `2025-${String((i % 12) + 1).padStart(2, '0')}-${String((i * 7) % 28 + 1).padStart(2, '0')}`,
  isDeleted: i % 7 === 6,
}));

/**
 * An OdataSource over PEOPLE: the grid's `$filter` is turned into a JS predicate (contains / eq / ne / ge / le,
 * and / or), so the filters on the page really filter.
 */
// ponytail: regex OData-to-JS, covers the clauses the library emits; a real app uses fetchOdataPage against an API.
export function memorySource(rows: Person[] = PEOPLE): OdataSource<Person> {
  const field = (f: string) => f[0].toLowerCase() + f.slice(1);
  const literal = (v: string) => v.startsWith("'") ? JSON.stringify(v.slice(1, -1).replace(/''/g, "'")) : /^\d{4}-\d\d-\d\d$/.test(v) ? JSON.stringify(v) : v;
  const ops: Record<string, string> = { eq: '===', ne: '!==', ge: '>=', gt: '>', le: '<=', lt: '<' };
  return {
    get: (q: PageQuery) => {
      let list = [...rows];
      if (q.filter) {
        const js = q.filter
          .replace(/contains\(tolower\((\w+)\),\s*('(?:[^']|'')*')\)/g, (_, f, v) => `String(r.${field(f)}).toLowerCase().includes(${literal(v)})`)
          .replace(/\b([A-Z]\w*) (eq|ne|ge|gt|le|lt) ('(?:[^']|'')*'|[\w.-]+)/g, (_, f, op, v) => `r.${field(f)} ${ops[op]} ${literal(v)}`)
          .replace(/ and /g, ' && ').replace(/ or /g, ' || ');
        const keep = new Function('r', `return ${js};`) as (r: Person) => boolean;
        list = list.filter(keep);
      }
      if (q.sortField) {
        const k = field(q.sortField) as keyof Person, dir = q.sortDir === 'desc' ? -1 : 1;
        list.sort((a, b) => String(a[k]).localeCompare(String(b[k])) * dir);
      }
      return of({ items: list.slice((q.page - 1) * q.pageSize, q.page * q.pageSize), total: list.length });
    },
  };
}

const month = () => new Date().toISOString().slice(0, 7);

@Directive()
export class Ctx {
  confirmService = inject(UiConfirmService);
  notify = inject(UiNotificationService);
  loadingService = inject(UiLoadingService);
  theme = inject(UiThemeService);

  /** The last event a demo emitted, shown under its output. */
  last = signal('');
  log(what: string, value?: unknown): void {
    this.last.set(value === undefined ? what : `${what}: ${typeof value === 'string' ? value : JSON.stringify(value)}`);
  }

  countries: SelectOption[] = [
    { value: 'GR', label: 'Greece' }, { value: 'FR', label: 'France' }, { value: 'DE', label: 'Germany' },
    { value: 'IT', label: 'Italy' }, { value: 'ES', label: 'Spain' },
  ];
  regions: SelectOption[] = [
    { value: 'att', label: 'Attica', description: 'Athens, Piraeus' },
    { value: 'mac', label: 'Macedonia', description: 'Thessaloniki, Kavala' },
    { value: 'cre', label: 'Crete', description: 'Heraklion, Chania' },
    { value: 'ion', label: 'Ionian Islands', description: 'Corfu, Zakynthos', inactive: true },
  ];
  roles: SelectOption[] = [{ value: 'Admin', label: 'Admin' }, { value: 'Editor', label: 'Editor' }, { value: 'Viewer', label: 'Viewer' }];
  plans: SelectOption[] = [{ value: 'free', labelKey: 'demo.plan.free' }, { value: 'pro', labelKey: 'demo.plan.pro' }, { value: 'team', labelKey: 'demo.plan.team' }];
  units: SelectOption[] = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }];
  marks: SelectOption<number>[] = [{ value: 10, label: '10' }, { value: 20, label: '20' }, { value: 50, label: '50' }];
  statusOptions = SOFT_DELETE_STATUS_OPTIONS;
  statusClause = softDeleteClauseBuilder;

  form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(50)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.email] }),
    emails: new FormControl('', { nonNullable: true, validators: [emailListValidator] }),
    amount: new FormControl<number | null>(12.5),
    notes: new FormControl('Bring the climbing shoes.', { nonNullable: true }),
    birthday: new FormControl<Date | null>(new Date(1992, 4, 17)),
    country: new FormControl<string>('GR', { nonNullable: true }),
    region: new FormControl<string | null>('ion'),
    regions: new FormControl<string[]>(['att', 'cre'], { nonNullable: true }),
    mark: new FormControl<number | null>(20),
    year: new FormControl<number | null>(new Date().getFullYear()),
    password: new FormControl('secret', { nonNullable: true }),
    newPassword: new FormControl('', { nonNullable: true, validators: [Validators.required, strongPassword] }),
    agree: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
    notify: new FormControl(true, { nonNullable: true }),
    plan: new FormControl('pro', { nonNullable: true }),
    unit: new FormControl<string | null>('week'),
    color: new FormControl<string | null>('#0d9488'),
    body: new FormControl('<h3>Welcome</h3><p>Your account is <b>ready</b>.</p>', { nonNullable: true }),
  });
  passwords = new FormGroup({
    newPassword: new FormControl('', { nonNullable: true }),
    confirmPassword: new FormControl('', { nonNullable: true }),
  }, { validators: matchingFields('newPassword', 'confirmPassword') });
  touchedName = (() => { const c = new FormControl('', { nonNullable: true, validators: Validators.required }); c.markAsTouched(); return c; })();

  people = memorySource();
  rowDetail = (p: Person) => `${p.email} · joined ${p.joined}`;
  notDeleted = (p: Person) => !p.isDeleted;
  isAdmin = (p: Person) => p.role === 'Admin';
  from = (day: string) => `Joined ge ${day}`;
  deleteMany = (ids: string[]): Observable<unknown> => { PEOPLE.filter(p => ids.includes(p.id)).forEach(p => (p.isDeleted = true)); return of(null); };
  restoreMany = (ids: string[]): Observable<unknown> => { PEOPLE.filter(p => ids.includes(p.id)).forEach(p => (p.isDeleted = false)); return of(null); };

  page = signal(3);
  pageSize = signal(20);

  events = (from: string, to: string): Observable<UiCalendarEvent<string>[]> => {
    const m = month();
    return of([
      { id: '1', date: `${m}-03`, title: 'Kalymnos climbing', color: '#0d9488', data: 'trip' },
      { id: '2', date: `${m}-11`, title: 'Sprint review', data: 'meeting' },
      { id: '3', date: `${m}-11`, title: 'Invoice run', color: '#b45309', data: 'billing' },
      { id: '4', date: `${m}-19`, title: 'Olympus hike', color: '#15803d', data: 'trip' },
      { id: '5', date: `${m}-26`, title: 'Release 2.2', color: '#7c3aed', data: 'release' },
    ].filter(e => e.date >= from && e.date < to));
  };
  calendarActions = [{ key: 'edit', icon: 'edit', labelKey: 'common.edit' }, { key: 'delete', icon: 'delete', labelKey: 'common.delete' }];

  tab = signal(0);
  drawerOpen = signal(false);
  year = signal('2026');
  periodSpan = signal(uiStoredPeriod('demo.period').span);
  periodYear = signal(uiStoredPeriod('demo.period').year);
  periodRange = computed(() => uiPeriodRange(this.periodSpan(), this.periodYear()));
  years: SelectOption[] = [{ value: '2024', label: '2024' }, { value: '2025', label: '2025' }, { value: '2026', label: '2026' }];

  steps: WizardStep[] = [
    { key: 'details', labelKey: 'demo.wizard.details' },
    { key: 'people', labelKey: 'demo.wizard.people' },
    { key: 'review', labelKey: 'demo.wizard.review' },
  ];
  tourOpen = signal(false);
  tourSteps: UiTourStep[] = [
    { titleKey: 'demo.tour.welcome', textKey: 'demo.tour.welcomeText' },
    { target: '#docs-nav', titleKey: 'demo.tour.menu', textKey: 'demo.tour.menuText' },
    { target: '#not-on-this-page', titleKey: 'demo.tour.menu', textKey: 'demo.tour.menuText' },
    { target: '#docs-search', titleKey: 'demo.tour.search', textKey: 'demo.tour.searchText' },
  ];

  step = signal('details');
  done = signal<string[]>([]);
  go(by: number): void {
    const i = this.steps.findIndex(s => s.key === this.step());
    if (by > 0) this.done.update(d => [...new Set([...d, this.step()])]);
    this.step.set(this.steps[i + by].key);
  }

  progress = signal(35);
  photos = [
    'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300"><defs><linearGradient id="a" x2="1" y2="1"><stop offset="0" stop-color="#0369a1"/><stop offset="1" stop-color="#0d9488"/></linearGradient></defs><rect width="800" height="300" fill="url(#a)"/><path d="M0 300 L220 120 L360 230 L520 90 L800 300Z" fill="#0c4a6e" opacity=".55"/></svg>'),
    'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300"><defs><linearGradient id="b" x2="1" y2="1"><stop offset="0" stop-color="#b45309"/><stop offset="1" stop-color="#db2777"/></linearGradient></defs><rect width="800" height="300" fill="url(#b)"/><circle cx="620" cy="90" r="50" fill="#fde68a" opacity=".8"/></svg>'),
    'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300"><defs><linearGradient id="c" x2="1" y2="1"><stop offset="0" stop-color="#7c3aed"/><stop offset="1" stop-color="#0369a1"/></linearGradient></defs><rect width="800" height="300" fill="url(#c)"/><path d="M0 220 Q200 150 400 220 T800 210 V300 H0Z" fill="#fff" opacity=".25"/></svg>'),
  ];
  logo = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40"><rect width="40" height="40" rx="10" fill="#0369a1"/><text x="48" y="27" font-family="Arial" font-weight="700" font-size="20" fill="#0c4a6e">Acme</text></svg>');
  today = new Date();
  minDate = new Date(1950, 0, 1);
  fav = false;
  activeTone = activeTone;
  firstError = firstError;
  passwordStrength = passwordStrength;

  ask(): void {
    this.confirmService.confirm({ titleKey: 'demo.confirm.title', messageKey: 'demo.confirm.message' })
      .subscribe(() => this.log('confirmed'));
  }
  askPrimary(): void {
    this.confirmService.confirm({ titleText: 'Publish the report?', messageText: 'It becomes visible to the whole team.', variant: 'primary', confirmKey: 'demo.publish', cancelKey: 'common.cancel' })
      .subscribe(() => this.log('published'));
  }
  busy(ms: number): void {
    this.loadingService.start();
    setTimeout(() => this.loadingService.stop(), ms);
  }
  async pickFiles(files: File[]): Promise<void> {
    this.log('filesSelected', files.map(f => `${f.name} (${f.size} B)`));
  }
}
