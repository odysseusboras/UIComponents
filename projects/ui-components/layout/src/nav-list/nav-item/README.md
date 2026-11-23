# Nav item

Selector: `<ui-shared-nav-item>`  
Class: `UiSharedNavItemComponent`  
Import: `import { UiSharedNavItemComponent } from '@borassoft/ui-components/layout';`

## What it does

One routed entry of `<ui-shared-nav-list>`: icon + label, highlighted while its route is active.

## Features

- Active by route, exact match

### Active by route, exact match

```html
<div style="max-width: 260px">
  <ui-shared-nav-list>
    <ui-shared-nav-item link="/admin" icon="shield" labelKey="demo.nav.admin" />
    <ui-shared-nav-item link="/admin" icon="shield" labelKey="demo.nav.adminExact" exact />
  </ui-shared-nav-list>
</div>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `link` (required) | `string \| any[]` |  |  |
| `icon` | `string` | `''` |  |
| `labelKey` (required) | `string` |  |  |
| `exact` | `boolean` | `false` | Highlight only on an exact route match (for the index route). |

Live output of every snippet: `docs/index.html#nav-item`.
