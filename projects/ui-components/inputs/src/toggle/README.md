# Toggle

Selector: `<ui-shared-toggle>`  
Class: `UiSharedToggleComponent`  
Import: `import { UiSharedToggleComponent } from '@borassoft/ui-components/inputs';`

## What it does

The one on/off switch: a boolean FormControl with a translated label (or projected content).

## Features

- Boolean control with hint

### Boolean control with hint

```html
<ui-shared-toggle [control]="form.controls.notify" labelKey="demo.notify" hintKey="demo.notifyHint" />
<p class="docs-out">value: {{ form.controls.notify.value }}</p>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` (required) | `FormControl<boolean>` |  |  |
| `labelKey` | `string` | `''` |  |
| `hintKey` | `string` | `''` | A sentence of help under the control. |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#toggle`.
