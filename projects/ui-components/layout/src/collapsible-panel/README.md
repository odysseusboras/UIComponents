# Collapsible panel

Selector: `<ui-shared-collapsible-panel>`  
Class: `UiSharedCollapsiblePanelComponent`  
Import: `import { UiSharedCollapsiblePanelComponent } from '@borassoft/ui-components/layout';`

## What it does

A card panel whose body can be collapsed to its header. The state is remembered per `storageKey` in localStorage (`ui.collapsible.<storageKey>`), so a user who hides a stats block keeps it hidden across visits.

## Features

- Remembered open / closed state

### Remembered open / closed state

```html
<ui-shared-collapsible-panel titleKey="demo.stats" ledeKey="demo.statsLede" [badge]="3" storageKey="docs.stats">
  <div class="docs-row">
    <ui-shared-stat-tile icon="receipt_long" label="Invoices" [value]="248" />
    <ui-shared-stat-tile icon="warning" label="Rejected" [value]="3" tone="bad" />
  </div>
</ui-shared-collapsible-panel>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `titleKey` (required) | `string` |  |  |
| `ledeKey` | `string` | `''` |  |
| `badge` | `number \| null` | `null` | Small count next to the title (e.g. applied filters), shown when set and > 0. |
| `storageKey` (required) | `string` |  |  |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#collapsible-panel`.
