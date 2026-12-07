# @borassoft/ui-components

Shared Angular Material UI for Borassoft apps. Every component is prefixed `ui-shared-` (selectors) / `UiShared` (classes); services, tokens and the pipe keep `Ui` / `UI_`; app-specific components keep `app-`. Extracted from EINV; consumed by EINV and ATLAS (CHARIS_TOURISM). MIT. Peer deps: Angular 19.2+ (common, core, forms, router, platform-browser) and RxJS; Angular Material/CDK and `qrcode-generator` come with the package.

## Documentation

- **`docs/index.html`**: one self-contained page with every component, each functionality as a code snippet with its live output, and the API tables (inputs, outputs, methods, content slots). Download it and open it in a browser; GitHub shows only its source.
- **A `README.md` in every component folder**: what the component does, its features, the snippets and the API. Index:

<!-- docs:start -->
| Entry | Components |
|---|---|
| Buttons | [Button](projects/ui-components/buttons/src/button/README.md) · [Icon button](projects/ui-components/buttons/src/icon-button/README.md) · [Button group](projects/ui-components/buttons/src/button-group/README.md) · [Menu](projects/ui-components/buttons/src/menu/README.md) · [Menu item](projects/ui-components/buttons/src/menu/menu-item/README.md) · [Button content](projects/ui-components/buttons/src/button/button-content/README.md) |
| Display | [Icon](projects/ui-components/display/src/icon/README.md) · [Status chip](projects/ui-components/display/src/status-chip/README.md) · [Stat tile](projects/ui-components/display/src/stat-tile/README.md) · [Display date](projects/ui-components/display/src/display-date/README.md) · [QR code](projects/ui-components/display/src/qr-code/README.md) · [Avatar](projects/ui-components/display/src/avatar/README.md) · [Image](projects/ui-components/display/src/image/README.md) · [Carousel](projects/ui-components/display/src/carousel/README.md) · [Hint](projects/ui-components/display/src/hint/README.md) · [Inactive value](projects/ui-components/display/src/inactive-value/README.md) |
| Feedback | [Confirm dialog](projects/ui-components/feedback/src/confirm-dialog/README.md) · [Notifications](projects/ui-components/feedback/src/notification/README.md) · [Loading overlay](projects/ui-components/feedback/src/loading-overlay/README.md) · [Spinner](projects/ui-components/feedback/src/spinner/README.md) · [Progress bar](projects/ui-components/feedback/src/progress-bar/README.md) |
| Grid | [Grid](projects/ui-components/grid/src/grid/README.md) · [Grid column](projects/ui-components/grid/src/grid-column/README.md) · [Pager](projects/ui-components/grid/src/pager/README.md) · [Grid export](projects/ui-components/grid/src/grid-export/README.md) · [Bulk delete / restore](projects/ui-components/grid/src/bulk-delete-restore/README.md) |
| Inputs | [Text input](projects/ui-components/inputs/src/text-input/README.md) · [Textarea input](projects/ui-components/inputs/src/textarea-input/README.md) · [Select](projects/ui-components/inputs/src/select/README.md) · [Multi-select](projects/ui-components/inputs/src/multi-select/README.md) · [Year select](projects/ui-components/inputs/src/year-select/README.md) · [Period picker](projects/ui-components/inputs/src/period-picker/README.md) · [Date input](projects/ui-components/inputs/src/date-input/README.md) · [Password field](projects/ui-components/inputs/src/password-field/README.md) · [Checkbox](projects/ui-components/inputs/src/checkbox/README.md) · [Toggle](projects/ui-components/inputs/src/toggle/README.md) · [Radio group](projects/ui-components/inputs/src/radio-group/README.md) · [Segmented](projects/ui-components/inputs/src/segmented/README.md) · [Color swatches](projects/ui-components/inputs/src/color-swatches/README.md) · [File button](projects/ui-components/inputs/src/file-button/README.md) · [HTML editor](projects/ui-components/inputs/src/html-editor/README.md) |
| Layout | [Page header](projects/ui-components/layout/src/page-header/README.md) · [Breadcrumb](projects/ui-components/layout/src/breadcrumb/README.md) · [Collapsible panel](projects/ui-components/layout/src/collapsible-panel/README.md) · [Side drawer](projects/ui-components/layout/src/side-drawer/README.md) · [Side panel](projects/ui-components/layout/src/side-panel/README.md) · [Nav list](projects/ui-components/layout/src/nav-list/README.md) · [Nav item](projects/ui-components/layout/src/nav-list/nav-item/README.md) · [Nav group](projects/ui-components/layout/src/nav-list/nav-group/README.md) · [Tabs](projects/ui-components/layout/src/tabs/README.md) · [Tab](projects/ui-components/layout/src/tabs/tab/README.md) · [Divider](projects/ui-components/layout/src/divider/README.md) · [Section title](projects/ui-components/layout/src/section-title/README.md) · [App header](projects/ui-components/layout/src/app-header/README.md) · [App footer](projects/ui-components/layout/src/app-footer/README.md) · [Wizard](projects/ui-components/layout/src/wizard/README.md) · [Tour](projects/ui-components/layout/src/tour/README.md) · [Menu hub](projects/ui-components/layout/src/menu-hub/README.md) · [Server down](projects/ui-components/layout/src/server-down/README.md) |
| Calendar | [Calendar](projects/ui-components/calendar/src/calendar/README.md) |
| Core | [Theme service](projects/ui-components/src/lib/theme/README.md) · [Pipes and helpers](projects/ui-components/src/lib/README.md) |
<!-- docs:end -->

Both are generated from the sources (JSDoc, `input()` / `output()` declarations, `<ng-content>` slots) and the snippets in `docs/pages.ts`. After changing a component, regenerate them before committing:

```bash
npm run docs      # builds the library, then docs/index.html, the component READMEs and the index above
```

A new component gets its page by adding one entry to `docs/pages.ts`.

## Entry points

Import from the entry point that owns the symbol — each is its own bundle file, so an app only downloads what a route actually uses (a single flat entry pulled the whole library into the initial bundle):

| Import from | Contains |
|---|---|
| `@borassoft/ui-components` | i18n tokens + `uiTranslate`, `firstError`, `SelectOption`, the grid-filter contract (`UI_GRID_FILTER`, `GridFilterState`, `odataString`, `andClauses`), `uiStorage`, `trackPointerDrag`, `UiThemeService`, `provideUiDates` (day-first datepicker adapter) |
| `@borassoft/ui-components/grid` | grid, column, filters, pager, OData helpers |
| `@borassoft/ui-components/inputs` | every form input |
| `@borassoft/ui-components/buttons` | button, icon button, button group, menu, menu item |
| `@borassoft/ui-components/layout` | app header, app footer, page header, collapsible panel, side drawer, side panel, tabs, nav list, divider |
| `@borassoft/ui-components/feedback` | confirm dialog/service, loading overlay/service, notifications, spinner, progress bar |
| `@borassoft/ui-components/display` | status chip (+ tones), stat tile, display date, QR code, icon, avatar |

## What's in it

| Area | Selector / class | Notes |
|---|---|---|
| Grid | `<ui-shared-grid>` `UiSharedGridComponent` (filters sit in a collapsible «Filters» panel, remembered per `storageKey`, with a count of applied filters when collapsed; `selectable` + `#bulkActions`, `[preselect]`, `[canSelect]` (rows that may be ticked, e.g. not deleted), master-detail via `<ng-template #detail let-row>` - a leading arrow opens the template under the row; `[defaultHidden]` columns start hidden (each key once per user; «Reset» restores them); public `visibleColumns()` and `lastQuery()` = what the user sees), `<ui-shared-grid-column>` `UiSharedGridColumnComponent`, `<ui-shared-pager>` `UiSharedPagerComponent`, `<ui-shared-grid-export>` (`[grid]`, `url`, `fileNameKey`, `defaultSort`, `[columns]`: `UiExportColumns`; Excel / CSV built by the API from the grid's columns, `$filter` and `$orderby`; `UiGridExportService` also gives `labels` / `yesNo` / `activeDeleted` for coded values; texts `export.*`), `<ui-shared-bulk-delete-restore>` (`[rows]` with `id` + `isDeleted`, `[deleteMany]`, `[restoreMany]`, `(done)`: the soft-delete buttons of a `#bulkActions` bar; texts `common.delete` / `common.restore` / `common.bulk.*`), `UI_HTTP_SILENT` (primary entry; HttpContext flag: the caller shows the error itself, the app's interceptor stays quiet) | OData grid: filters (the inputs below, see *Inputs are also the grid filters*), sorting, paging, row actions, bulk selection, persisted column layout. `OdataSource`, `fetchOdataPage`, `SOFT_DELETE_STATUS_OPTIONS`, `softDeleteClauseBuilder`. |
| Inputs | `<ui-shared-select>`, `<ui-shared-multi-select>` (`control: FormControl<T[]>`, `options`; inactive options only while selected; a search box on top of the panel: typing narrows the options, ignoring case and accents, and the picks stay; placeholder `core.select.search`; three picks or more show «3 selected» via `core.grid.selected`) `UiSharedSelectComponent` (the one dropdown: type to filter, `freeText` optional), `<ui-shared-year-select>` (`control: FormControl<number | null>`, current year ± `range` (5), keeps an older stored year), `<ui-shared-period-picker>` `UiSharedPeriodPickerComponent` (`storagePrefix`, `years`, two-way `span` and `year`; with `uiStoredPeriod` and `uiPeriodRange` from the primary entry), `<ui-shared-text-input>`, `<ui-shared-textarea-input>`, `<ui-shared-date-input>`, `<ui-shared-password-field>` (`strength`: a weak / medium / strong meter under a new-password field), `<ui-shared-checkbox>`, `<ui-shared-toggle>`, `<ui-shared-radio-group>`, `<ui-shared-segmented>` `UiSharedSegmentedComponent` (`labelKey`: an eyebrow label above, also its accessible name; `hintKey`: a hint below), `<ui-shared-color-swatches>` (`[control]`, `[presets]` default `UI_COLOR_PRESETS`, `optional` adds a "none" swatch), `<ui-shared-file-button>` `UiSharedFileButtonComponent` (`loading` + `loadingKey` like the button: spinner, label swap, disabled), `<ui-shared-html-editor>` `UiSharedHtmlEditorComponent` (`labelKey`: a `<label>` tied to the source textarea) | Options are `SelectOption` (`{ value, label }` or `{ value, labelKey }`; an optional translated `description` is a second, muted line under the label in `<ui-shared-select>`'s open list, searched like the label, never shown in the closed field). `firstError(control)` → `form.errors.<validator>`. New passwords: `passwordStrength(value)` (strong = 12+ characters with lowercase, uppercase, digit and symbol; medium = 8+ with three of them), the `strongPassword` validator (`passwordWeak`) and the group validator `matchingFields('newPassword', 'confirmPassword')` (`passwordMismatch`, also set on the second control). Text input, select, multi-select, date input and segmented double as grid filters. Every labelled input shows the red `*` required marker from `Validators.required`, reactively (`requiredSignal`: adding or removing the validator later updates it); a hand-drawn label gets it with class `ui-shared-required`. |
| Buttons | `<ui-shared-button>` `UiSharedButtonComponent`, `<ui-shared-icon-button>` `UiSharedIconButtonComponent`, `<ui-shared-button-group>` `UiSharedButtonGroupComponent`, `<ui-shared-menu>` `UiSharedMenuComponent`, `<ui-shared-menu-item>` `UiSharedMenuItemComponent`, `<ui-shared-button-content>` (the shared icon + label + trailing icon inside button, menu item and nav item) | The only buttons an app renders. Menus are keyboard-navigable (arrows / Home / End). Menu: project the trigger into `[slot=trigger]`, the rows after it; `align` start / end, `flush`, `wide`, `(opened)`. `variant` primary / secondary / accent / danger / danger-filled / text / pill (compact rounded header pill, e.g. a context switcher with icon + name + caret as content; `--ui-button-pill-padding` tightens it), `size` sm / md / lg, `icon` / `iconEnd`, `labelKey` or `label`, `loading` + `loadingKey`, `routerLink` (renders an anchor), `block`. Icon button: `icon`, `tooltipKey` (= aria-label), `tone` default / danger / accent / warning, `size` sm (32px) / md (40px), `pressed` (boolean: a toggle, sets `aria-pressed` on the inner button; omitted = a plain action). Button group: `align` end / start / between / center, `divided` (form footer rule), `stack` (`true`: always a vertical list; `"narrow"`: only while the group itself is narrower than 640px, so the group must get its width from its parent). Menu item: `icon`, `labelKey`, `danger`, `disabled`, listen to `(click)`. |
| Primitives | `<ui-shared-icon>` (`name`, `size` sm / md / lg, `tone`, `badge`; resize from an app rule with `--ui-icon-size`), `<ui-shared-spinner>` (`size` px), `<ui-shared-progress-bar>` (`value` or indeterminate), `<ui-shared-divider>` (`vertical`) | The Material icon / spinner / progress / divider, wrapped so apps never import `@angular/material`. |
| Calendar | `<ui-shared-calendar>` `UiSharedCalendarComponent` (`@borassoft/ui-components/calendar`: `[source]="(from, to) => Observable<UiCalendarEvent[]>"`, `[actions]` hover buttons, `[month]` / `(monthChange)`, `(dateClick)`, `(eventClick)`, `(eventAction)`, `reload()`) | Month grid of all-day events on FullCalendar (a library dependency); the look is in the theme, locale follows `UI_LOCALE`. |
| Layout | `<ui-shared-page-header>` `UiSharedPageHeaderComponent` (renders the breadcrumb trail above the title), `<ui-shared-breadcrumb>` + `provideUiBreadcrumbs(tree)` (`UiBreadcrumbNode`: `path`, `labelKey` / `label(params)`, `redirect`, `children`; a node without a label shows the page title; `UiBreadcrumbLabels.set(id, name)` names a `:param` crumb once the page knows the record), `<ui-shared-collapsible-panel>` `UiSharedCollapsiblePanelComponent`, `<ui-shared-side-drawer>` `UiSharedSideDrawerComponent`, `<ui-shared-side-panel>` `UiSharedSidePanelComponent`, `<ui-shared-tabs>` + `<ui-shared-tab>` (`labelKey` / `label`, lazy content, `[selected]` / `(selectedChange)`; give every tab a `link` and the strip becomes a router nav bar over the page's `<router-outlet>`), `<ui-shared-nav-list>` + `<ui-shared-nav-item>` (`link`, `icon`, `labelKey`, `exact`; without `link` it is an action on `(click)`, `danger` paints it red) + `<ui-shared-nav-group>` (label only, or `collapsible` + `storageKey` with its items nested inside), `<ui-shared-app-header>` (slots `brand` / `nav` / `actions`; helper classes `__brand`, `__mark`, `__wordmark`, `__sep`, `__user`, `__user-text`, `__user-name`, `__user-role`), `<ui-shared-app-footer>` (slots `start` / `links` / `end`), `<ui-shared-wizard>` (`steps: WizardStep[]` with `key`/`labelKey`/optional `link`, `active`, `done`, `canNext`, `canFinish`, `busy`, `(back)`/`(next)`/`(finish)`, `[slot=actions]` for extra footer buttons; the host routes between steps), `<ui-shared-tour>` (`steps: UiTourStep[]` with `titleKey` / `textKey` and an optional `target` CSS selector, `[(open)]`; dims the page, lights the target and shows a card with Skip / Back / Next; a step whose target is not on the page is left out; Escape closes; texts `tour.skip` + the wizard's `wizard.back` / `wizard.next` / `wizard.finish`), `<ui-shared-section-title>` (`labelKey` / `label`: a group's title in small caps over a hairline), `<ui-shared-menu-hub>` (a nav group's landing page from the route `data` `UiMenuHubData` = optional `titleKey` (none = cards only, no page header, for a hub inside a page that has one), optional `ledeKey`, `cards: UiMenuHubCard[]`; `UI_MENU_HUB_FEATURES` hides cards whose `feature` is off, `UI_MENU_HUB_IS_ADMIN` the `adminOnly` ones), `<ui-shared-server-down>` + `withUiHealthGuard(routes)` / `uiHealthGuard` / `UiHealthService` (`UI_HEALTH_URL` required, `UI_SERVER_DOWN_PATH`; texts `serverDown.*`; leaving the server-down page loads the wanted page afresh, so the app's start-up runs again) | Page title/lede/back, collapsible card (state in `ui.collapsible.<key>`), right slide-in drawer (re-parents itself to `<body>`), resizable left shell nav (state in `ui.sidePanel.<key>`; optional `[slot=head]` row with `__title` / `__subtitle`, where the collapse toggle also lives). Sticky top bar and slim footer every app shares. |
| Feedback | `<ui-shared-confirm-dialog>` + `UiConfirmService` (`ConfirmDialogData`), `<ui-shared-loading-overlay>` + `UiLoadingService` (blocks input from the first `start()`, draws the ring after a 250 ms grace), `UiNotificationService` | Yes/No dialog emitting only on Yes; loading overlay with a 250 ms grace period (`start()/stop()/visible`); snackbar wrapper (`success/info/warn/error`). |
| Display | `<ui-shared-carousel>` (`images: string[]`, `interval` ms, 0 = no auto-play; crossfade, arrows + dots; projected content on top; veil through `--ui-carousel-veil`; labels `core.carousel.image/previous/next`), `<ui-shared-status-chip>` `UiSharedStatusChipComponent` (`StatusTone`, `activeTone()`), `<ui-shared-stat-tile>` `UiSharedStatTileComponent`, `<ui-shared-display-date>` `UiSharedDisplayDateComponent`, `<ui-shared-qr-code>` `UiSharedQrCodeComponent`, `<ui-shared-avatar>` , `<ui-shared-hint>` (`text` / `textKey`, `iconOnly`: just the "i" with the text as tooltip, `clamp`, `tone`), `<ui-shared-image>` (`src`, `alt`, `height`, `maxWidth`, `fullWidth`, `fallback`), `<ui-shared-inactive-value>` (`label`, `inactive`: struck-through + "inactive" mark for a reference to a soft-deleted row; `SelectOption.inactive` does the same inside `<ui-shared-select>`, which hides inactive options unless they are the current value) (`name`, `size` md / lg) | Status pill, KPI tile, the one date format, QR code SVG, initials disc. |
| Theme | `UiThemeService` (`UiTheme`), `UI_THEME_STORAGE_KEY` | Light/dark on `<html data-theme>`, persisted under `ui.theme` by default. |
| i18n | `UI_TRANSLATE`, `UI_DEFAULT_TEXTS`, `UiTranslatePipe` (`uiTranslate`), `UI_REFRESH`, `UI_LOCALE`, `UI_DATE_FORMAT` | |
| Helpers | `UiMoneyPipe` (`uiMoney`: two decimals and the currency, `common.euro` by default), `emailListValidator` (comma / semicolon separated e-mails), `isAcceptableImage(file, maxBytes)` | |

## Styling: structure in the components, the look in one theme

Every component has its own `.html` and `.scss`. The component SCSS holds **structure only** (display, flex/grid, position, overflow, cursor) and starts from the same `host()` mixin (`src/lib/styles/_host.scss`), so all components share identical defaults: `box-sizing: border-box; min-width: 0; max-width: 100%`, plus their display. Nothing visual goes there — no colour, border, spacing or type.

The **look** (colours, borders, radius, spacing, type, hover, motion) is one global stylesheet the app includes once, at the top of its `styles.scss`:

```scss
@use '@borassoft/ui-components/styles/theme';
```

Its selectors are global and namespaced (`.ui-shared-grid__th`, `.ui-shared-pager__page`, `.ui-shared-status-chip--ok`, …), so the app overrides any of them with plain CSS after the `@use` — no `::ng-deep`, no `!important`. Values come from `--ui-*` tokens (`src/lib/styles/_tokens.scss`) that fall back to the app's own tokens:

```
--ui-line: var(--surface-line, #e2e5ea)   --ui-surface: var(--surface-card, #fff)   --ui-text: var(--text-strong, #111827)
--ui-accent: var(--brand-from, #2563eb)   --ui-radius: var(--r-md, 10px)            --ui-success / --ui-warning / --ui-danger / --ui-info (+ -soft)
```

So an app themes the library by defining its tokens (`--surface-line`, `--brand-from`, …), by setting `--ui-*` on an element (`ui-shared-grid { --ui-cell-pad-y: 0.5rem; }`), or by overriding a theme rule. A few structural knobs are variables too: `--ui-filter-width` (260px), `--ui-z-drawer`, `--ui-z-overlay`, `--ui-sticky-top`, `--ui-viewport-h`. Every thin border is `--ui-hairline` and every focus ring `--ui-focus-width`, so an app that zooms its root can snap both to whole pixels in one place.

The theme file is ordered like the entry points — buttons, display, feedback, grid, inputs, layout — then the app-wide Material rules and the keyframes; a new component's look goes in its entry's section, and its element name in `$components` (so a subtree can be re-themed).

- **App-wide Material behaviour** is in the theme too, so every app looks and behaves the same: form-field focus outline (`--ui-focus-width`), no line through a floating label, errors only after the user leaves a field and in one colour (outline, label, icon, message — hover and focus included), hint/error spacing, dropdown panels, dialogs, menus, tooltips, buttons, tab bodies that don't scroll on their own, and the `UiNotificationService` toasts (`ui-shared-toast--success|info|warn|error`).
- **`body.ui-resizing`** is set while a grid column or the side panel is drag-resized.

## Remembering choices in the browser

`uiStorage` (get / set / remove / getJson / setJson) is the only way the library touches `localStorage` and never throws. On top of it:

- `storedChoice(key, allowed)` / `storeChoice(key, value)` — a remembered choice, ignored when it is no longer allowed;
- `storageKey` on `<ui-shared-segmented>` and `<ui-shared-select>` saves the choice and restores it on load (applied immediately when the input is a grid filter);
- the grid (`storageKey`: column widths, column order, and the current view — applied filters, page and page size), the collapsible panel, the side panel and `UiThemeService` persist their own state.

## Build a package

```bash
npm install          # once
# bump "version" in projects/ui-components/package.json
npm run pack         # -> packages/borassoft-ui-components-<version>.tgz
```

Every version has an entry in [RELEASE_NOTES.md](RELEASE_NOTES.md) (what changed, what an app must do); `npm run check` fails without it. Always bump the version before you pack: npm stores the tarball's hash in each consumer's lock file, so rebuilding the same version breaks `npm install` with EINTEGRITY.

## Use it in an app

The package owns Angular Material and the CDK (they are its `dependencies`, not peers): an app installs the tarball only and never lists `@angular/material` / `@angular/cdk` itself. In `styles.scss`:

```scss
@use '@borassoft/ui-components/styles/material' as ui-material;   // Material base theme (palettes chosen here)
@use '@borassoft/ui-components/styles/theme';                       // the ui-shared look
html { @include ui-material.theme(); }                              // optional: $typography, $density, $primary, $tertiary
```

and in `app.config.ts` add `provideUiDates()` for the day-first datepicker. The Material Icons font link stays in `index.html`. An app template never contains a `mat-*` element or directive - every Material feature is a `ui-shared-*` component.


Copy the tarball into the app's own `packages/` folder (next to its `package.json`) and commit it, so the app builds without this repo.

```jsonc
// <app>/package.json
"@borassoft/ui-components": "file:packages/borassoft-ui-components-4.4.0.tgz"
```

```ts
// app.config.ts — every provider is optional
{ provide: UI_TRANSLATE, useFactory: () => { const i18n = inject(I18nService); return (k: string) => i18n.t(k); } },
{ provide: UI_REFRESH,   useFactory: () => inject(GridRefreshService).signals$ },
{ provide: UI_LOCALE,    useFactory: () => { const i18n = inject(I18nService); return () => i18n.locale(); } },
{ provide: UI_DATE_FORMAT, useValue: 'dd/MM/yyyy, HH:mm' },
{ provide: UI_THEME_STORAGE_KEY, useValue: 'aade.theme' },
```

- Without `UI_TRANSLATE` the components use English defaults (`UI_DEFAULT_TEXTS`: `core.grid.*`, `pager.*`, `common.*`, `sidePanel.*`, `htmlEditor.*`, `form.password.*` (with `form.password.strength.weak|medium|strong`), `form.errors.*` (with `passwordWeak`, `passwordMismatch`), including the datepicker's `matDatepickerParse` / `Min` / `Max`). Add those keys to the app's dictionary for other languages. The translator should read the app's locale signal so the impure `uiTranslate` pipe re-renders on language change.
- Without `UI_REFRESH` no push-based grid reloads happen.
- `UI_LOCALE` is a *function* returning the locale (default `() => 'en-US'`) so `<ui-shared-display-date>` re-evaluates when the host's locale signal changes; `UI_DATE_FORMAT` is the single Angular date format it renders (default `dd/MM/yyyy, HH:mm`).
- `UI_THEME_STORAGE_KEY` (default `ui.theme`) lets a host keep the key it already stored the theme under.

```html
<ui-shared-grid [source]="source" storageKey="users" initialSortField="Name" (rowClick)="open($event)">
  <ui-shared-text-input labelKey="users.search" [fields]="['Name','Email']" />
  <ui-shared-select labelKey="users.country" [options]="countries" field="Country" />
  <ui-shared-segmented [options]="statusOptions" initial="active" [clauseBuilder]="statusClause" />
  <ui-shared-grid-column key="name" labelKey="users.name" sortField="Name">   <!-- width="8rem" gives a default width; unset columns share the rest -->
    <ng-template #cell let-u>{{ u.name }}</ng-template>
  </ui-shared-grid-column>
  <ng-template #actions let-u><ui-shared-menu-item icon="open_in_new" labelKey="common.open" (click)="open(u)" /></ng-template>
</ui-shared-grid>

<ui-shared-select [control]="form.controls.country" labelKey="form.country" [options]="countries" nullable />
<ui-shared-select [control]="form.controls.mark" labelKey="form.mark" [options]="marks" freeText inputMode="numeric" />
<ui-shared-password-field [control]="form.controls.password" labelKey="auth.password" autocomplete="current-password" />
<ui-shared-password-field [control]="form.controls.newPassword" labelKey="auth.newPassword" autocomplete="new-password" [strength]="true" />

// app.config.ts - the breadcrumb tree mirrors the routes; the header renders the trail above every title
provideUiBreadcrumbs([
  { path: 'admin', labelKey: 'nav.admin', redirect: 'companies', children: [
    { path: 'companies', labelKey: 'admin.companies.title', children: [{ path: ':id' }] },
  ] },
]),

<ui-shared-page-header titleKey="admin.companies.title" ledeKey="admin.companies.lede">
  <ui-shared-button slot="actions" variant="primary" icon="add" labelKey="admin.companies.add" (click)="create()" />
</ui-shared-page-header>

<ui-shared-side-drawer [open]="!!editing()" titleKey="admin.companies.edit" (close)="editing.set(null)">
  …form…
  <ui-shared-button slot="actions" labelKey="common.cancel" (click)="editing.set(null)" />
  <ui-shared-button slot="actions" variant="primary" labelKey="common.save" [loading]="saving()" (click)="save()" />
</ui-shared-side-drawer>

<ui-shared-status-chip [tone]="activeTone(row.isDeleted)" icon="check_circle">Active</ui-shared-status-chip>
<ui-shared-display-date [value]="row.dateCreated" />
```

```ts
inject(UiConfirmService).confirm({ titleKey: 'x.delete', messageKey: 'x.deleteConfirm' }).subscribe(() => …);
inject(UiNotificationService).success('Saved');
```

### Dropdowns

`<ui-shared-select>` is the only dropdown, and every dropdown is editable: typing filters the options (label or value), arrows / Enter / click pick one, the ▾ icon opens the list. The control holds the option value.

- Strict by default: text that matches no option is put back to the current choice on blur; clearing the text sets `''`. `nullable` adds an explicit "none" option.
- `freeText`: typed text that matches no option becomes the value (codes, numbers the list may not have).
- Filter values are written as OData literals: numbers and GUIDs bare (`TypeId eq e059…`), text quoted (`odataLiteral`).

### Inputs are also the grid filters

There are no separate filter components. `<ui-shared-text-input>`, `<ui-shared-select>`, `<ui-shared-multi-select>`, `<ui-shared-date-input>` and `<ui-shared-segmented>` are form inputs on their own; projected into `<ui-shared-grid>` with a filter setting they become its filters:

| Input | Filter setting | Clause |
|---|---|---|
| text-input | `[fields]` | `contains(tolower(F), 'text')` on any field |
| select | `field`, `initial` | `F eq value` — only for an option's value (a typed label counts) |
| multi-select | `field` | `F eq a or F eq b` — any of the picked values (`anyOfClause`) |
| date-input | `[clauseBuilder]` only | the builder gets the picked day as `YYYY-MM-DD` (`d => \`OrderDate ge ${d}\``) |
| segmented | `field` (`all` = none), `initial` (defaults to the first option) | `F eq 'value'` |

Any of them takes `[clauseBuilder]` for a custom clause. `[control]` is optional in filter mode. Typing only changes the pending value; the grid's Search (or Enter in any filter) applies all filters in one fetch, Clear restores the initial values. The contract is `UiGridFilter` / `UI_GRID_FILTER` / `GridFilterState` in the primary entry, so another input can join by providing it.

**Advanced search.** Filters wrapped in `<div uiGridAdvanced>` (`UiGridAdvancedDirective`, grid entry) stay out of the panel until the user opens them with the «Advanced search» toggle the grid then shows after the basic filters (`core.grid.filter.advanced`; open/closed is remembered per `storageKey`). They keep filtering while closed: the toggle carries the count of applied ones.

**Layout of the panel.** Basic filters, the toggle, then the advanced ones after a hairline, all in one wrapping row; Clear / Search are its last item, pushed right, so they sit in the bottom-right corner (beside the last filters when there is room, on a line of their own when not).

**Headers.** A column header carries its full label as a tooltip (`title`), so a label cut by a narrow column can still be read.

**Wide grids.** When the shown columns need more room than the grid has, the table scrolls sideways and the last column (gear + row menu) stays pinned to the right edge. The grid decides this by measuring the table against the room it has, so a table that fits never shows a scrollbar (whatever the app's root font size or page zoom) and apps need no CSS of their own for it.

`firstError(control)` returns `form.errors.<validatorKey>` for the first error of a touched/dirty control — built-in and custom validators alike.

The grid's backend must be a real OData controller (`value` + `@odata.count`).

## Layout

Every entry point has the same shape: `<entry>/public-api.ts` + `<entry>/src/<component>/ui-shared-<component>.component.{ts,html,scss}`. A component that only exists inside another one lives in its parent's folder (`button/button-content/`, `menu/menu-item/`, `tabs/tab/`, `nav-list/nav-item/`); plain helpers sit in the folder of what they serve (`odata/soft-delete.ts`, `forms/dates.ts`).

```
projects/ui-components/
  src/                         primary entry (@borassoft/ui-components)
    public-api.ts
    lib/i18n.ts                UI_TRANSLATE, UI_REFRESH, UI_LOCALE, UI_DATE_FORMAT, UI_DEFAULT_TEXTS, uiTranslate
    lib/storage.ts             uiStorage, storedChoice / storeChoice — localStorage that never throws
    lib/pointer-drag.ts        trackPointerDrag — shared column / panel resize tracking
    lib/forms/                 firstError, SelectOption (+ uiOptionText pipe), dates (provideUiDates, UiDateAdapter)
    lib/filters/grid-filter.ts UiGridFilter contract, GridFilterState, odataString, andClauses, eqClause
    lib/theme/                 UiThemeService
    lib/styles/_host.scss      host() / form-field() — the structure every component starts from
    lib/styles/_tokens.scss    the --ui-* token map (the only place a raw colour is written)
    lib/styles/_theme.scss     the default look (published as @borassoft/ui-components/styles/theme)
    lib/styles/_material.scss  the Material base theme (published as @borassoft/ui-components/styles/material)
  buttons/src/                 button/ (+ button-content/), icon-button/, button-group/, menu/ (+ menu-item/)
  display/src/                 icon/, status-chip/ (+ status-tones), stat-tile/, display-date/, qr-code/
  feedback/src/                confirm-dialog/ (+ confirm.service), loading-overlay/ (+ loading.service),
                               notification/, spinner/, progress-bar/
  grid/src/                    grid/, grid-column/, pager/, odata/ (odata-source, odata-fetch, soft-delete)
  calendar/src/                calendar/
  inputs/src/                  color-swatches/, select/, text-input/, textarea-input/, date-input/, password-field/,
                               checkbox/, toggle/, radio-group/, segmented/, file-button/, html-editor/
  layout/src/                  breadcrumb/ (+ ui-breadcrumbs.ts: provideUiBreadcrumbs, resolveUiBreadcrumbs), page-header/, collapsible-panel/, side-drawer/, side-panel/, divider/,
                               tabs/ (+ tab/), nav-list/ (+ nav-item/, nav-group/)
tools/check-grid-filters.ts    runtime check of the grid filters (`npm run check`)
tools/migrate-to-ui-shared.py  3.x → 4.x consumer migration
packages/                      built tarballs that consumers reference
```

## Migrating an app from 3.x to 4.0

4.0 renames every component to the `ui-shared-` prefix (`<ui-grid>` → `<ui-shared-grid>`, `UiGridComponent` → `UiSharedGridComponent`) and merges the `{ value, label }` option types into `SelectOption` (primary entry; `ComboOption`, `SegmentedOption`, `CoreGridSelectOption`, `CoreGridRadioOption` are gone). The grid filter components are gone: use `<ui-shared-text-input [fields]>`, `<ui-shared-select field>` and `<ui-shared-segmented>` (same attributes). `<ui-combo-input>` / `<ui-shared-autocomplete>` are `<ui-shared-select freeText>`; `<ui-shared-select>` no longer has `multiple`. `StatTone` is `StatusTone | ''`, the resize body class is `ui-resizing`, the components' internal CSS classes are `ui-shared-*` blocks, and the look moved to `@borassoft/ui-components/styles/theme` — add the `@use` to the app's `styles.scss`. Services, tokens and the `uiTranslate` pipe keep their names.

```bash
python tools/migrate-to-ui-shared.py <app>/src   # selectors, classes, filters, option types, imports
```
