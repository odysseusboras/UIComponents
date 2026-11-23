# Grid column

Selector: `<ui-shared-grid-column>`  
Class: `UiSharedGridColumnComponent`  
Import: `import { UiSharedGridColumnComponent } from '@borassoft/ui-components/grid';`

## What it does

Column descriptor projected as a child of `<ui-shared-grid>`. Carries:
- `<c>`key`</c>`: short identifier (used by ngFor + as a debug aid).
- `<c>`labelKey`</c>`: translation key for the table header cell.
- `<c>`sortField`</c>`: OData PascalCase field name for `<c>`$orderby`</c>`. Omit to make the column non-sortable.
- `<c>`align`</c>`: optional cell alignment hint (default left).
- `<c>`width`</c>`: optional default CSS width (e.g. '5rem'); the user's drag-resize overrides it. Columns without a width share the remaining space.
- A single projected `<c>`#cell`</c>` ng-template that receives the row via `<c>`let-row`</c>` and renders the cell body.

Example: `<pre>` &lt;ng-template #cell let-u&gt;{{ u.email }}&lt;/ng-template&gt; &lt;/ui-shared-grid-column&gt; `</pre>`

## Features

- Sort field, alignment, width, custom cell

### Sort field, alignment, width, custom cell

```html
<ui-shared-grid [source]="people" [initialPageSize]="5">
  <ui-shared-grid-column key="person" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>
      <span style="display: inline-flex; gap: .5rem; align-items: center"><ui-shared-avatar [name]="p.name" /> {{ p.name }}</span>
    </ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="id" labelKey="demo.col.id" align="right" width="5rem">
    <ng-template #cell let-p>{{ p.id }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="country" labelKey="demo.country" align="center" width="7rem">
    <ng-template #cell let-p>{{ p.country }}</ng-template>
  </ui-shared-grid-column>
</ui-shared-grid>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `key` (required) | `string` |  |  |
| `labelKey` (required) | `string` |  |  |
| `sortField` | `string \| undefined` | `undefined` |  |
| `align` | `'left' \| 'right' \| 'center'` | `'left'` |  |
| `width` | `string \| undefined` | `undefined` |  |

Live output of every snippet: `docs/index.html#grid-column`.
