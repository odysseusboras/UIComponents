# Nav item

Selector: `<ui-shared-nav-item>`  
Class: `UiSharedNavItemComponent`  
Import: `import { UiSharedNavItemComponent } from '@borassoft/ui-components/layout';`

## What it does

One entry of `<ui-shared-nav-list>`: icon + label. With a `link` it is a route, highlighted while active. Without one it is an action the host handles on `(click)` (sign out); `danger` paints it red.

## Features

- Active by route, exact match
- An action instead of a route (no link), in red

### Active by route, exact match

```html
<div style="max-width: 260px">
  <ui-shared-nav-list>
    <ui-shared-nav-item link="/admin" icon="shield" labelKey="demo.nav.admin" />
    <ui-shared-nav-item link="/admin" icon="shield" labelKey="demo.nav.adminExact" exact />
  </ui-shared-nav-list>
</div>
```

### An action instead of a route (no link), in red

```html
<div style="max-width: 260px">
  <ui-shared-nav-list>
    <ui-shared-nav-item link="/admin" icon="shield" labelKey="demo.nav.admin" />
    <ui-shared-nav-item danger icon="logout" labelKey="demo.nav.signOut" (click)="log('sign out')" />
  </ui-shared-nav-list>
</div>
<p class="docs-out">{{ last() }}</p>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `link` | `string \| any[] \| null` | `null` |  |
| `icon` | `string` | `''` |  |
| `labelKey` (required) | `string` |  |  |
| `exact` | `boolean` | `false` | Highlight only on an exact route match (for the index route). |
| `danger` | `boolean` | `false` |  |

Live output of every snippet: `docs/index.html#nav-item`.
