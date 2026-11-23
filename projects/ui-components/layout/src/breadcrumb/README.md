# Breadcrumb

Selector: `<ui-shared-breadcrumb>`  
Class: `UiSharedBreadcrumbComponent`  
Import: `import { UiSharedBreadcrumbComponent } from '@borassoft/ui-components/layout';`

## What it does

Breadcrumb trail for the current URL, from the tree the app registers with `provideUiBreadcrumbs`. Renders nothing with fewer than two crumbs. The last crumb is the current page: its node label, or `currentLabel` (the page title) when the node has none. `<ui-shared-page-header>` renders it above the title, so pages need not place it themselves.

## Features

- Trail from the registered tree

### Trail from the registered tree

```html
<ui-shared-breadcrumb currentLabel="Acme Ltd" />
```

```ts
provideUiBreadcrumbs([
  { path: 'admin', labelKey: 'demo.nav.admin', redirect: 'companies', children: [
    { path: 'companies', labelKey: 'demo.nav.companies', children: [{ path: ':id' }] },
  ] },
])
// a :param crumb without a label shows currentLabel, or UiBreadcrumbLabels.set('42', 'Acme Ltd')
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `currentLabel` | `string` | `''` | Label of the current page when its node has none (the page title). |

### Methods

| Name | Signature | Description |
|---|---|---|
| `visible` | `visible()  (signal)` | Whether a trail renders (two crumbs or more); the page header reads it. |

Live output of every snippet: `docs/index.html#breadcrumb`.
