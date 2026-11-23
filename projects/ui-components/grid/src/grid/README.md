# Grid

Selector: `<ui-shared-grid>`  
Class: `UiSharedGridComponent`  
Import: `import { UiSharedGridComponent } from '@borassoft/ui-components/grid';`

## What it does

Reusable table view. Columns are declared by projecting `<ui-shared-grid-column>` children.

USER STATE PERSISTED IN LOCALSTORAGE (when [storageKey] is set):
- column WIDTH per column key (px), set by dragging the right edge of each header.
- column ORDER, set by dragging a header onto another.
- the current VIEW: applied filter values, sort, page and page size, so a reload (or coming back to the page) lands on what the user was looking at. All three are restored on init so a logged-in user gets their layout and their view back across sessions. State lives at: app.coreGrid.`<storageKey>`.widths -> { [key]: number } app.coreGrid.`<storageKey>`.order -> string[] (column keys) app.coreGrid.`<storageKey>`.view -> { page, pageSize, filters: unknown[], sortField, sortDir, clause } app.coreGrid.`<storageKey>`.settings -> { hidden: string[], pagerTop: boolean } (hidden columns + "pager above the table", picked in the header gear menu). app.coreGrid.`<storageKey>`.defaultHidden -> string[] (the `defaultHidden` keys already applied once)

Sort: clicking a sortable header label cycles none -> asc -> desc -> none. Sort or page-size changes reset to page 1.

## Features

- Columns, sorting, paging
- Filters: text, select, segmented
- Multi-select, date and advanced search
- Row actions and row click
- Selection and bulk actions
- Master-detail
- Persisted layout, hidden columns, empty state

### Columns, sorting, paging

```html
<ui-shared-grid [source]="people" initialSortField="Name" [initialPageSize]="5" [pageSizeOptions]="[5, 10, 20]">
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="email" labelKey="demo.col.email" sortField="Email">
    <ng-template #cell let-p>{{ p.email }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="joined" labelKey="demo.col.joined" sortField="Joined" align="right" width="8rem">
    <ng-template #cell let-p>{{ p.joined }}</ng-template>
  </ui-shared-grid-column>
</ui-shared-grid>
```

```ts
// any OdataSource<T>; in an app: get: q => fetchOdataPage(http, '/odata/People', q, {}, toView)
people: OdataSource<Person> = memorySource();
```

### Filters: text, select, segmented

```html
<ui-shared-grid #g [source]="people" [initialPageSize]="5">
  <ui-shared-segmented [options]="statusOptions" initial="active" [clauseBuilder]="statusClause" />
  <ui-shared-text-input labelKey="demo.search" [fields]="['Name', 'Email']" />
  <ui-shared-select labelKey="demo.country" [options]="countries" field="Country" />
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="country" labelKey="demo.country" sortField="Country">
    <ng-template #cell let-p>{{ p.country }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="status" labelKey="demo.col.status">
    <ng-template #cell let-p><ui-shared-status-chip [tone]="activeTone(p.isDeleted)">{{ p.isDeleted ? 'Deleted' : 'Active' }}</ui-shared-status-chip></ng-template>
  </ui-shared-grid-column>
</ui-shared-grid>
<p class="docs-out">$filter: {{ g.lastQuery()?.filter }}</p>
```

```ts
statusOptions = SOFT_DELETE_STATUS_OPTIONS;    // Active / Deleted / All
statusClause = softDeleteClauseBuilder;         // 'IsDeleted eq false' …
```

### Multi-select, date and advanced search

```html
<ui-shared-grid #g [source]="people" storageKey="docs.advanced" [initialPageSize]="5">
  <ui-shared-multi-select labelKey="demo.role" [options]="roles" field="Role" />
  <div uiGridAdvanced>
    <ui-shared-date-input labelKey="demo.joinedFrom" [clauseBuilder]="from" />
    <ui-shared-select labelKey="demo.country" [options]="countries" field="Country" />
  </div>
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="role" labelKey="demo.role" sortField="Role">
    <ng-template #cell let-p>{{ p.role }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="joined" labelKey="demo.col.joined" sortField="Joined">
    <ng-template #cell let-p>{{ p.joined }}</ng-template>
  </ui-shared-grid-column>
</ui-shared-grid>
<p class="docs-out">$filter: {{ g.lastQuery()?.filter }}</p>
```

```ts
from = (day: string) => `Joined ge ${day}`;   // day = 'YYYY-MM-DD'
```

### Row actions and row click

```html
<ui-shared-grid [source]="people" [initialPageSize]="5" (rowClick)="log('rowClick', $event.name)">
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="role" labelKey="demo.role">
    <ng-template #cell let-p>{{ p.role }}</ng-template>
  </ui-shared-grid-column>
  <ng-template #actions let-p>
    <ui-shared-menu-item icon="open_in_new" label="Open" (click)="log('open', p.name)" />
    @if (p.role !== 'Admin') {
      <ui-shared-menu-item icon="delete" labelKey="common.delete" danger (click)="log('delete', p.name)" />
    }
  </ng-template>
</ui-shared-grid>
<p class="docs-out">{{ last() }}</p>
```

### Selection and bulk actions

```html
<ui-shared-grid #g [source]="people" selectable [canSelect]="notDeleted" [preselect]="isAdmin" [initialPageSize]="5">
  <ui-shared-segmented [options]="statusOptions" initial="all" [clauseBuilder]="statusClause" />
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="role" labelKey="demo.role">
    <ng-template #cell let-p>{{ p.role }}</ng-template>
  </ui-shared-grid-column>
  <ng-template #bulkActions let-rows>
    <ui-shared-button size="sm" [label]="'Email ' + rows.length" icon="mail" />
  </ng-template>
</ui-shared-grid>
```

```ts
notDeleted = (p: Person) => !p.isDeleted;    // [canSelect]
isAdmin = (p: Person) => p.role === 'Admin'; // [preselect]
```

### Master-detail

```html
<ui-shared-grid [source]="people" [initialPageSize]="5">
  <ui-shared-grid-column key="name" labelKey="demo.col.name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ng-template #detail let-p>
    <ui-shared-hint [text]="rowDetail(p)" />
  </ng-template>
</ui-shared-grid>
```

### Persisted layout, hidden columns, empty state

```html
<ui-shared-grid [source]="people" storageKey="docs.people" [defaultHidden]="['email']" [initialPageSize]="5" emptyKey="demo.empty">
  <ui-shared-text-input labelKey="demo.search" [fields]="['Name']" />
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="email" labelKey="demo.col.email">
    <ng-template #cell let-p>{{ p.email }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="country" labelKey="demo.country">
    <ng-template #cell let-p>{{ p.country }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-button slot="empty-actions" variant="primary" icon="add" label="Add person" />
</ui-shared-grid>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `source` (required) | `OdataSource<T>` |  |  |
| `emptyKey` | `string` | `'core.grid.empty'` |  |
| `initialPageSize` | `number` | `20` |  |
| `pageSizeOptions` | `number[]` | `[10, 20, 50, 100]` |  |
| `initialSortField` | `string \| undefined` | `undefined` | Default sort applied on first load. Matches an OData PascalCase field name. |
| `initialSortDir` | `SortDirection` | `'asc'` | Default sort direction. Defaults to 'asc' when initialSortField is set. |
| `storageKey` | `string \| undefined` | `undefined` | Optional storage key - when set, the grid persists per-column widths and order to localStorage so the user's layout is restored across sessions. Pick something unique-per-grid like "admin-companies" / "tenant-contracted". |
| `selectable` | `boolean` | `false` | When true, the grid renders a leading checkbox column (header = select-all on the current page, per-row = select that row) and a bulk-action bar above the table. Project a <ng-template #bulkActions let-rows> to fill the bar; `rows` is the array of currently-selected rows. Selection is per-page and clears on every fetch (page / filter / sort change or refresh()). |
| `preselect` | `((row: T) => boolean) \| null` | `null` | Rows a fetched page starts with ticked (only with `selectable`): every row the predicate accepts is selected as soon as the page arrives. `[preselect]="r => r.status === 'Valid'"`. |
| `canSelect` | `((row: T) => boolean) \| null` | `null` | Rows that may be ticked (only with `selectable`); the others show a disabled checkbox and select-all skips them. `[canSelect]="r => !r.isDeleted"`. |
| `refreshKey` | `string \| undefined` | `undefined` | When set, the grid reloads its CURRENT page (filters/sort/paging untouched) every time a SignalR `gridRefresh` signal with a matching key arrives - e.g. "Invoices" so the documents grid updates when a background submit completes. |
| `defaultHidden` | `readonly string[]` | `[]` | Columns the grid starts with hidden; the user shows them from the gear menu. Each key is hidden once: a column the user then shows stays shown, and a key added later is hidden for users who already have settings. «Reset» puts these back instead of showing every column. |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `rowClick` | `T` | Emitted when an interactive row is clicked - wire it to open the detail page / side panel for that row. |

### Methods

| Name | Signature | Description |
|---|---|---|
| `visibleColumns` | `visibleColumns()  (signal)` | Rendered columns: the user's order minus the hidden ones (the last visible column can't be hidden). Public: an export repeats what the user sees. |
| `refresh` | `refresh(): void` |  |
| `clearSelection` | `clearSelection(): void` | Public so consumers can drop the selection after a bulk action. |
| `reset` | `reset(): void` |  |

### Content slots

- `ui-shared-text-input, ui-shared-select, ui-shared-multi-select, ui-shared-date-input, ui-shared-segmented`
- `[uiGridAdvanced]`
- `[slot=empty-actions]`

Live output of every snippet: `docs/index.html#grid`.
