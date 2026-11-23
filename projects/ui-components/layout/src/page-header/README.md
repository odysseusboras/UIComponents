# Page header

Selector: `<ui-shared-page-header>`  
Class: `UiSharedPageHeaderComponent`  
Import: `import { UiSharedPageHeaderComponent } from '@borassoft/ui-components/layout';`

## What it does

Standard page header - title (h1) + optional lede line + optional back link.

Two ways to provide content:
- translation KEYS (preferred for static labels) via `titleKey` / `ledeKey`
- literal STRINGS (for dynamic content like an entity name) via `titleText` / `ledeText`

Translation keys win when both are set:

The breadcrumb trail (`provideUiBreadcrumbs`) renders above the title on every page; the current page's crumb is this title, and the back link is dropped while a trail shows. Set `breadcrumb="false"` to leave it out.

Detail pages set `backLink` (a routerLink value) to render a small "← Back" link above the title; set `(back)` instead (with no `backLink`) for an imperative handler. Project content into `[slot=actions]` for page-level actions.

## Features

- Title, lede and actions
- Literal texts and a back link
- Imperative back
- With the breadcrumb trail

### Title, lede and actions

```html
<ui-shared-page-header titleKey="demo.nav.companies" ledeKey="demo.companiesLede">
  <ui-shared-button slot="actions" variant="primary" icon="add" label="Add company" />
</ui-shared-page-header>
```

### Literal texts and a back link

```html
<ui-shared-page-header titleText="Acme Ltd" ledeText="Greece · VAT 099999999" [backLink]="['/admin/companies']" backKey="demo.nav.companies" [breadcrumb]="false" />
```

### Imperative back

```html
<ui-shared-page-header titleText="Invoice 2026-114" showBack (back)="log('back')" [showActions]="false" />
<p class="docs-out">{{ last() }}</p>
```

### With the breadcrumb trail

```html
<ui-shared-page-header titleText="Acme Ltd" />
```

```ts
// app.config.ts (the docs page sits at /admin/companies/42)
provideUiBreadcrumbs([
  { path: 'admin', labelKey: 'demo.nav.admin', redirect: 'companies', children: [
    { path: 'companies', labelKey: 'demo.nav.companies', children: [{ path: ':id' }] },
  ] },
])
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `titleKey` | `string` | `''` | Translation key for the page title. Wins over titleText. |
| `titleText` | `string` | `''` | Literal title text (e.g. an entity name). Used only when titleKey is empty. |
| `ledeKey` | `string` | `''` | Translation key for the lede paragraph. Wins over ledeText. |
| `ledeText` | `string` | `''` | Literal lede text. Used only when ledeKey is empty. |
| `backLink` | `string \| any[] \| null` | `null` | routerLink target for the back link. `null` + a `(back)` listener renders a button instead. |
| `backKey` | `string` | `'common.back'` | Translation key for the back link label. |
| `showBack` | `boolean` | `false` | Force the back control on (as a button) even without a `backLink`. |
| `showActions` | `boolean` | `true` | Whether the [slot=actions] projection should be rendered. |
| `breadcrumb` | `boolean` | `true` | Render the breadcrumb trail above the title (when the app registered a tree). |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `back` | `void` | Emitted when the back BUTTON (no `backLink`) is clicked. |

### Content slots

- `[slot=actions]`

Live output of every snippet: `docs/index.html#page-header`.
