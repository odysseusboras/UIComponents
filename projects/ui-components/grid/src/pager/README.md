# Pager

Selector: `<ui-shared-pager>`  
Class: `UiSharedPagerComponent`  
Import: `import { UiSharedPagerComponent } from '@borassoft/ui-components/grid';`

## What it does

Kendo-style pager: first / prev / page numbers (with ellipsis) / next / last, plus a page-size dropdown and a "showing N–M of T" summary.

Inputs are reactive (signals); navigation triggers `<c>`pageChange`</c>` / `<c>`pageSizeChange`</c>` outputs - the parent (CoreGrid) owns the source of truth and re-renders as the bound signals update.

Page numbers are 1-based (matches OData $skip semantics and reads naturally in the UI).

## Features

- Standalone pager

### Standalone pager

```html
<ui-shared-pager [page]="page()" [pageSize]="pageSize()" [total]="236" [pageSizeOptions]="[10, 20, 50]"
                 (pageChange)="page.set($event)" (pageSizeChange)="pageSize.set($event); page.set(1)" />
<p class="docs-out">page {{ page() }}, size {{ pageSize() }}</p>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `page` (required) | `number` |  | Current page (1-based). |
| `pageSize` (required) | `number` |  | Rows per page. |
| `total` (required) | `number` |  | Total rows in the unfiltered dataset (reported by the server). |
| `pageSizeOptions` | `number[]` | `[10, 20, 50, 100]` | Page-size options. Defaults to a common spread. |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `pageChange` | `number` |  |
| `pageSizeChange` | `number` |  |

### Methods

| Name | Signature | Description |
|---|---|---|
| `goTo` | `goTo(p: number): void` |  |

Live output of every snippet: `docs/index.html#pager`.
