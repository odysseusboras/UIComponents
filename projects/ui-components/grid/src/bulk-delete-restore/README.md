# Bulk delete / restore

Selector: `<ui-shared-bulk-delete-restore>`  
Class: `UiSharedBulkDeleteRestoreComponent`  
Import: `import { UiSharedBulkDeleteRestoreComponent } from '@borassoft/ui-components/grid';`

## What it does

The Delete / Restore buttons of a soft-deletable grid's bulk bar. Delete acts on the selected rows that are not deleted (after a confirm), restore on the deleted ones; each button shows only when there is something for it.

## Features

- Soft-delete buttons of the bulk bar

### Soft-delete buttons of the bulk bar

```html
<ui-shared-grid #g [source]="people" selectable [initialPageSize]="5">
  <ui-shared-segmented [options]="statusOptions" initial="all" [clauseBuilder]="statusClause" />
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p><ui-shared-inactive-value [label]="p.name" [inactive]="p.isDeleted" /></ng-template>
  </ui-shared-grid-column>
  <ng-template #bulkActions let-rows>
    <ui-shared-bulk-delete-restore [rows]="rows" [deleteMany]="deleteMany" [restoreMany]="restoreMany" (done)="g.refresh()" />
  </ng-template>
</ui-shared-grid>
```

```ts
deleteMany = (ids: string[]) => this.api.delete(ids);    // Observable<unknown>
restoreMany = (ids: string[]) => this.api.restore(ids);
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `rows` (required) | `readonly { id: string; isDeleted: boolean }[]` |  |  |
| `deleteMany` (required) | `(ids: string[]) => Observable<unknown>` |  |  |
| `restoreMany` (required) | `(ids: string[]) => Observable<unknown>` |  |  |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `done` | `void` |  |

Live output of every snippet: `docs/index.html#bulk-delete-restore`.
