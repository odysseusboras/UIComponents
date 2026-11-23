# Year select

Selector: `<ui-shared-year-select>`  
Class: `UiSharedYearSelectComponent`  
Import: `import { UiSharedYearSelectComponent } from '@borassoft/ui-components/inputs';`

## What it does

Year dropdown: the current year ± `range` (default 5). The control holds a number. A stored year outside that window (an old record) is still listed, so the field never shows empty. Typing filters like every ui-shared-select ("202" → 2020…2029); required is read from the control.

## Features

- Current year ± range

### Current year ± range

```html
<ui-shared-year-select [control]="form.controls.year" labelKey="demo.year" />
<ui-shared-year-select [control]="form.controls.year" labelKey="demo.year" [range]="2" nullable />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` (required) | `FormControl<number \| null>` |  |  |
| `labelKey` (required) | `string` |  |  |
| `range` | `number` | `5` | Years offered before and after the current one. |
| `nullable` | `boolean` | `false` |  |
| `hintKey` | `string \| undefined` | `undefined` |  |

### Methods

| Name | Signature | Description |
|---|---|---|
| `years` | `years()  (signal)` |  |

Live output of every snippet: `docs/index.html#year-select`.
