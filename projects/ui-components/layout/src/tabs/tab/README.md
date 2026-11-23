# Tab

Selector: `<ui-shared-tab>`  
Class: `UiSharedTabComponent`  
Import: `import { UiSharedTabComponent } from '@borassoft/ui-components/layout';`

## What it does

One tab of `<ui-shared-tabs>`. Its content renders lazily, only while selected. Label: `labelKey` (translated) or `label` (raw text). With `link` the tab is a route.

## Features

- Label, icon, link, disabled

### Label, icon, link, disabled

```html
<ui-shared-tabs>
  <ui-shared-tab label="Overview" icon="dashboard">Lazy content</ui-shared-tab>
  <ui-shared-tab labelKey="demo.tabs.info">Info</ui-shared-tab>
  <ui-shared-tab label="Soon" disabled />
</ui-shared-tabs>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `labelKey` | `string` | `''` |  |
| `label` | `string` | `''` |  |
| `link` | `string \| any[] \| null` | `null` | Routed tab: a routerLink target (relative to the current route). The tabs strip then navigates and the app's `<router-outlet>` shows the page. |
| `icon` | `string` | `''` |  |
| `disabled` | `boolean` | `false` | Shown but not selectable (nothing behind it yet, e.g. a count of 0). The caller moves the selection off it. |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#tab`.
