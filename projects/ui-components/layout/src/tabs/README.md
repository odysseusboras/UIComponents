# Tabs

Selector: `<ui-shared-tabs>`  
Class: `UiSharedTabsComponent`  
Import: `import { UiSharedTabsComponent } from '@borassoft/ui-components/layout';`

## What it does

The one tab strip: flat labels, no animation, content rendered only for the selected tab. `selected` / `(selectedChange)` for two-way state (query params).

Routed tabs: give every tab a `link` and put the page's `<router-outlet>` after the strip - the strip is then a nav bar (each tab a URL, active by the router), the tabs carry no content.

## Features

- Content tabs, two-way selection
- Routed tabs (nav bar)

### Content tabs, two-way selection

```html
<ui-shared-tabs [selected]="tab()" (selectedChange)="tab.set($event)">
  <ui-shared-tab labelKey="demo.tabs.info" icon="info"><p>Company details.</p></ui-shared-tab>
  <ui-shared-tab label="Users (12)"><p>Rendered only while selected.</p></ui-shared-tab>
  <ui-shared-tab label="Billing" disabled><p>Disabled.</p></ui-shared-tab>
</ui-shared-tabs>
<p class="docs-out">selected: {{ tab() }}</p>
```

### Routed tabs (nav bar)

```html
<ui-shared-tabs>
  <ui-shared-tab link="/admin/companies/42" labelKey="demo.tabs.info" />
  <ui-shared-tab link="/admin/companies/42/users" label="Users" />
</ui-shared-tabs>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `selected` | `number` | `0` |  |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `selectedChange` | `number` |  |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#tabs`.
