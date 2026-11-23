# Stat tile

Selector: `<ui-shared-stat-tile>`  
Class: `UiSharedStatTileComponent`  
Import: `import { UiSharedStatTileComponent } from '@borassoft/ui-components/display';`

## What it does

The one KPI tile (overview stats, summaries): icon + label + value, optional tinted tone, optional link. Project extra lines as content; they render under the value in the muted sub style.

## Features

- Value, tone and sub line
- Loading and link

### Value, tone and sub line

```html
<div class="docs-row">
  <ui-shared-stat-tile icon="trending_up" label="Income" [value]="12480 | uiMoney" tone="ok">Net {{ 10064 | uiMoney }}</ui-shared-stat-tile>
  <ui-shared-stat-tile icon="warning" label="Rejected" [value]="3" tone="bad" />
  <ui-shared-stat-tile icon="hourglass_top" label="Pending" [value]="14" tone="warn" />
  <ui-shared-stat-tile icon="people" label="Customers" [value]="null" />
</div>
```

### Loading and link

```html
<div class="docs-row">
  <ui-shared-stat-tile icon="receipt_long" label="Invoices" [value]="248" [loading]="true" />
  <ui-shared-stat-tile icon="receipt_long" label="Invoices" [value]="248" [link]="['/admin/companies']" [queryParams]="{ status: 'open' }" />
</div>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `icon` (required) | `string` |  |  |
| `label` (required) | `string` |  | Already translated. |
| `value` | `string \| number \| null \| undefined` | `null` | Already formatted; ignored while `loading`, shows an em dash when empty. |
| `loading` | `boolean` | `false` |  |
| `tone` | `StatusTone \| ''` | `''` | Tints the icon and the value. |
| `link` | `any[] \| null` | `null` |  |
| `queryParams` | `Record<string, unknown> \| null` | `null` |  |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#stat-tile`.
