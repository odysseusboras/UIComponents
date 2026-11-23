# Calendar

Selector: `<ui-shared-calendar>`  
Class: `UiSharedCalendarComponent`  
Import: `import { UiSharedCalendarComponent } from '@borassoft/ui-components/calendar';`

## What it does

Month grid of all-day events, fed lazily per visible range like the grid is fed per page: `source(from, to)` answers the events of `[from, to)` (ISO dates). The shown month is reported through `monthChange` (yyyy-MM); `dateClick` gives the clicked day, `eventClick` the clicked event's data, `eventAction` the hover button pressed on an event.

## Features

- Month of all-day events, hover actions

### Month of all-day events, hover actions

```html
<ui-shared-calendar [source]="events" [actions]="calendarActions" [maxPerDay]="2"
    (monthChange)="log('monthChange', $event)" (dateClick)="log('dateClick', $event)"
    (eventClick)="log('eventClick', $event)" (eventAction)="log('eventAction', $event)" />
<p class="docs-out">{{ last() }}</p>
```

```ts
events = (from: string, to: string): Observable<UiCalendarEvent<string>[]> =>
  this.api.events(from, to);   // [{ id, date: 'yyyy-MM-dd', title, color?, data }]
calendarActions = [{ key: 'edit', icon: 'edit', labelKey: 'common.edit' }, { key: 'delete', icon: 'delete', labelKey: 'common.delete' }];
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `source` (required) | `(from: string, to: string) => Observable<UiCalendarEvent<T>[]>` |  |  |
| `actions` | `UiCalendarAction[]` | `[]` |  |
| `month` | `string \| null` | `null` | yyyy-MM to open on; the calendar otherwise starts on the current month. |
| `maxPerDay` | `number` | `4` | Rows per day before "+n more" (FullCalendar `dayMaxEvents`). |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `monthChange` | `string` |  |
| `dateClick` | `string` |  |
| `eventClick` | `T` |  |
| `eventAction` | `{ action: string; data: T }` |  |

### Methods

| Name | Signature | Description |
|---|---|---|
| `reload` | `reload(): void` | Re-asks `source` for the visible range (after a save or delete). |
| `resize` | `resize(): void` | FullCalendar sizes against a visible container - call when the host becomes visible again. |

Live output of every snippet: `docs/index.html#calendar`.
