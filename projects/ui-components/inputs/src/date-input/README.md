# Date input

Selector: `<ui-shared-date-input>`  
Class: `UiSharedDateInputComponent`  
Import: `import { UiSharedDateInputComponent } from '@borassoft/ui-components/inputs';`

## What it does

The one date picker. Day-first typing/display comes from `provideUiDates()` in the app config.

Inside `<ui-shared-grid>` with `[clauseBuilder]` it is a grid filter; the builder gets the picked day as an OData date literal (`2026-10-06`).

## Features

- Day-first picker with min / max

### Day-first picker with min / max

```html
<ui-shared-date-input [control]="form.controls.birthday" labelKey="demo.birthday" [min]="minDate" [max]="today" hintText="dd/MM/yyyy" />
```

```ts
providers: [provideUiDates()]   // app.config.ts: day-first typing and display
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` | `FormControl<any> \| null` | `null` | Optional when used as a grid filter. |
| `labelKey` (required) | `string` |  |  |
| `hintKey` | `string` | `''` |  |
| `hintText` | `string` | `''` |  |
| `min` | `Date \| null` | `null` |  |
| `max` | `Date \| null` | `null` |  |
| `subscriptSizing` | `SubscriptSizing` | `'dynamic'` |  |
| `clauseBuilder` | `ClauseBuilder<string> \| null` | `null` | Grid filter: clause for the picked day, given as `YYYY-MM-DD`. |

Live output of every snippet: `docs/index.html#date-input`.
