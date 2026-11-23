# Nav group

Selector: `<ui-shared-nav-group>`  
Class: `UiSharedNavGroupComponent`  
Import: `import { UiSharedNavGroupComponent } from '@borassoft/ui-components/layout';`

## What it does

Section label of `<ui-shared-nav-list>`. Two shapes:
- plain label above sibling items: `<ui-shared-nav-group labelKey="…" />`
- collapsible section with its items inside: `<ui-shared-nav-group labelKey="…" collapsible storageKey="admin.lists">…items…</ui-shared-nav-group>` The open/closed state is remembered per `storageKey` (`ui.choice.navGroup.<key>`).

## Features

- Label or collapsible section

### Label or collapsible section

```html
<div style="max-width: 260px">
  <ui-shared-nav-list>
    <ui-shared-nav-group labelKey="demo.nav.reports" icon="bar_chart" />
    <ui-shared-nav-group labelKey="demo.nav.lists" icon="list" collapsible storageKey="docs.lists2">
      <ui-shared-nav-item link="/lists/countries" icon="public" labelKey="demo.nav.countries" />
    </ui-shared-nav-group>
  </ui-shared-nav-list>
</div>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `labelKey` (required) | `string` |  |  |
| `icon` | `string` | `''` |  |
| `collapsible` | `boolean` | `false` |  |
| `storageKey` | `string` | `''` | Remembers open/closed under this key; without it the group starts open every time. |

### Methods

| Name | Signature | Description |
|---|---|---|
| `toggle` | `toggle(): void` |  |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#nav-group`.
