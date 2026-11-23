# Textarea input

Selector: `<ui-shared-textarea-input>`  
Class: `UiSharedTextareaInputComponent`  
Import: `import { UiSharedTextareaInputComponent } from '@borassoft/ui-components/inputs';`

## What it does

The one multi-line input. Same contract as ui-shared-text-input, plus `rows`.

## Features

- Rows, max length, read-only

### Rows, max length, read-only

```html
<ui-shared-textarea-input [control]="form.controls.notes" labelKey="demo.notes" rows="4" maxlength="500" />
<ui-shared-textarea-input [control]="form.controls.notes" labelKey="demo.notes" readonly />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` (required) | `FormControl<any>` |  |  |
| `labelKey` (required) | `string` |  |  |
| `rows` | `number` | `3` |  |
| `hintKey` | `string` | `''` |  |
| `hintText` | `string` | `''` |  |
| `maxlength` | `number \| string \| null` | `null` |  |
| `readonly` | `boolean` | `false` |  |
| `subscriptSizing` | `SubscriptSizing` | `'dynamic'` |  |

Live output of every snippet: `docs/index.html#textarea-input`.
