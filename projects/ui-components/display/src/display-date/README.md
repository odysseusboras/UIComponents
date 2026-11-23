# Display date

Selector: `<ui-shared-display-date>`  
Class: `UiSharedDisplayDateComponent`  
Import: `import { UiSharedDisplayDateComponent } from '@borassoft/ui-components/display';`

## What it does

Single source of truth for rendering ANY date.

ONE format app-wide, from `UI_DATE_FORMAT` (default `dd/MM/yyyy, HH:mm`), rendered in the locale `UI_LOCALE` returns. The `mode` input is accepted but IGNORED so existing `mode="date"` call sites keep working. Because the locale is read inside a computed, a host whose `UI_LOCALE` reads a signal gets a re-render on language change.

## Features

- Any date value, one format
- Empty and unparsable values
- App-wide format from UI_DATE_FORMAT

### Any date value, one format

```html
<p><ui-shared-display-date [value]="today" /></p>
<p><ui-shared-display-date value="2026-03-25T09:30:00Z" /></p>
<p><ui-shared-display-date [value]="1767225600000" /></p>
```

### Empty and unparsable values

```html
<p><ui-shared-display-date [value]="null" /></p>
<p><ui-shared-display-date [value]="null" empty="never" /></p>
<p><ui-shared-display-date value="not a date" empty="n/a" /></p>
```

### App-wide format from UI_DATE_FORMAT

```html
<ui-shared-display-date [value]="today" />
```

```ts
providers: [{ provide: UI_DATE_FORMAT, useValue: 'EEEE d MMMM y' }]
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `value` | `Date \| string \| number \| null \| undefined` | `null` | The date to render. Accepts ISO-8601 strings (the wire format), Date, number, null, undefined. |
| `mode` | `DisplayDateMode` | `'datetime'` | Accepted but IGNORED - there is one format (date + time). Kept so existing call sites don't break. |
| `empty` | `string` | `'—'` | What to render when the value is null/empty. Defaults to an em-dash. |

Live output of every snippet: `docs/index.html#display-date`.
