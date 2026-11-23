# Radio group

Selector: `<ui-shared-radio-group>`  
Class: `UiSharedRadioGroupComponent`  
Import: `import { UiSharedRadioGroupComponent } from '@borassoft/ui-components/inputs';`

## What it does

The one radio group for forms. Options are `SelectOption`s (label or labelKey), like ui-shared-select.

## Features

- Row and column

### Row and column

```html
<ui-shared-radio-group [control]="form.controls.plan" [options]="plans" labelKey="demo.plan" hintKey="demo.planHint" />
<ui-shared-radio-group [control]="form.controls.plan" [options]="plans" direction="column" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` (required) | `FormControl<any>` |  |  |
| `options` (required) | `SelectOption[]` |  |  |
| `labelKey` | `string` | `''` |  |
| `hintKey` | `string` | `''` | A sentence of help under the control. |
| `direction` | `'row' \| 'column'` | `'row'` |  |

Live output of every snippet: `docs/index.html#radio-group`.
