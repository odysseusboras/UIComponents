# Grid export

Selector: `<ui-shared-grid-export>`  
Class: `UiSharedGridExportComponent`  
Import: `import { UiSharedGridExportComponent } from '@borassoft/ui-components/grid';`

## What it does

«Export» (Excel or CSV) of a ui-shared-grid, built by the API over every row of the user's current view.

## Features

- Excel / CSV of what the grid shows

### Excel / CSV of what the grid shows

```html
<ui-shared-button-group>
  <ui-shared-grid-export [grid]="g" url="/api/people/export" fileNameKey="demo.peopleFile"
                         [columns]="{ joined: { format: 'date' } }" defaultSort="Name" />
</ui-shared-button-group>
<ui-shared-grid #g [source]="people" [initialPageSize]="5">
  <ui-shared-text-input labelKey="demo.search" [fields]="['Name']" />
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="joined" labelKey="demo.col.joined" sortField="Joined">
    <ng-template #cell let-p>{{ p.joined }}</ng-template>
  </ui-shared-grid-column>
</ui-shared-grid>
```

```ts
// The API answers GET /api/people/export?$filter&$orderby&columns=[…]&fileType with the file (stubbed here).
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `grid` (required) | `UiSharedGridComponent<T>` |  |  |
| `url` (required) | `string` |  | The export's GET url, e.g. "/api/users/export". |
| `fileNameKey` (required) | `string` |  | i18n key of the file (and sheet) name. |
| `columns` | `UiExportColumns` | `{}` | The columns that need more than their sortField: a format (money, dates) or labels for coded values. |
| `defaultSort` | `string \| undefined` | `undefined` | The field the list is sorted by when the user sorted no column. |

Live output of every snippet: `docs/index.html#grid-export`.
