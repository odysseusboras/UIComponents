# Color swatches

Selector: `<ui-shared-color-swatches>`  
Class: `UiSharedColorSwatchesComponent`  
Import: `import { UiSharedColorSwatchesComponent } from '@borassoft/ui-components/inputs';`

## What it does

A row of colour swatches bound to a string control (`#rrggbb`). With `optional` a leading "none" swatch clears the value - the record then inherits its parent's colour.

## Features

- Default presets, optional "none"
- Custom presets

### Default presets, optional "none"

```html
<ui-shared-color-swatches [control]="form.controls.color" optional />
<p class="docs-out">value: {{ form.controls.color.value }}</p>
```

### Custom presets

```html
<ui-shared-color-swatches [control]="form.controls.color" [presets]="['#111827', '#6b7280', '#e11d48']" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` (required) | `FormControl<string> \| FormControl<string \| null>` |  |  |
| `presets` | `string[]` | `UI_COLOR_PRESETS` |  |
| `optional` | `boolean` | `false` |  |
| `noneKey` | `string` | `'core.color.none'` | Translation key of the "none" swatch's label. |

Live output of every snippet: `docs/index.html#color-swatches`.
