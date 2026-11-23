# Checkbox

Selector: `<ui-shared-checkbox>`  
Class: `UiSharedCheckboxComponent`  
Import: `import { UiSharedCheckboxComponent } from '@borassoft/ui-components/inputs';`

## What it does

The one checkbox. Two modes:
- form mode: `[control]` is a boolean FormControl;
- selection mode (no control): `[checked]` / `[disabled]` in, `(changed)` out - for table row / select-all toggles that live in component state, not a form. Label is a translation key or projected content.

## Features

- Form mode
- Selection mode

### Form mode

```html
<ui-shared-checkbox [control]="form.controls.agree" labelKey="demo.agree" hintKey="demo.agreeHint" />
<p class="docs-out">value: {{ form.controls.agree.value }}</p>
```

### Selection mode

```html
<ui-shared-checkbox [checked]="true" ariaLabelKey="demo.selectRow" (changed)="log('changed', $event)">Selected</ui-shared-checkbox>
<ui-shared-checkbox [indeterminate]="true" tooltipKey="demo.selectAll">Some selected</ui-shared-checkbox>
<ui-shared-checkbox disabled>Disabled</ui-shared-checkbox>
<p class="docs-out">{{ last() }}</p>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` | `FormControl<boolean> \| null` | `null` |  |
| `labelKey` | `string` | `''` |  |
| `hintKey` | `string` | `''` | A sentence of help under the control. |
| `ariaLabelKey` | `string` | `''` |  |
| `tooltipKey` | `string` | `''` | Hover hint on the whole checkbox. |
| `checked` | `boolean` | `false` |  |
| `indeterminate` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `changed` | `boolean` |  |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#checkbox`.
