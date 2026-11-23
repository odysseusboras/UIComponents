# Segmented

Selector: `<ui-shared-segmented>`  
Class: `UiSharedSegmentedComponent`  
Import: `import { UiSharedSegmentedComponent } from '@borassoft/ui-components/inputs';`

## What it does

The one segmented control (single-choice button toggle row). Three uses:
- view state: `[value]` in, `(valueChange)` out;
- form: `[control]`;
- grid filter inside `<ui-shared-grid>`: `field` or `[clauseBuilder]`, plus `initial` (selected on load, restored by Clear; defaults to the first option). With `field`, the value `all` filters nothing.

`storageKey` remembers the choice in the browser and restores it on load (emitting `valueChange`, and applying it when used as a filter). The options must be known on init for the restore to happen.

## Features

- View state, remembered
- Form control with label and hint
- Disabled

### View state, remembered

```html
<ui-shared-segmented [options]="years" [value]="year()" (valueChange)="year.set($event)" storageKey="docs.year" ariaLabelKey="demo.year" />
<p class="docs-out">year: {{ year() }}</p>
```

### Form control with label and hint

```html
<ui-shared-segmented [control]="form.controls.unit" [options]="units" labelKey="demo.unit" hintKey="demo.unitHint" />
```

### Disabled

```html
<ui-shared-segmented [options]="units" value="day" disabled />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `options` (required) | `SelectOption<T>[]` |  |  |
| `value` | `T \| null` | `null` |  |
| `disabled` | `boolean` | `false` |  |
| `ariaLabelKey` | `string` | `''` |  |
| `labelKey` | `string` | `''` | Visible label above the row (also its accessible name unless `ariaLabelKey` is set). |
| `hintKey` | `string` | `''` | Explanatory text under the row, like a form field's hint. |
| `control` | `FormControl<T \| null> \| null` | `null` |  |
| `storageKey` | `string` | `''` | Remember the choice in the browser under this key. |
| `field` | `string \| null` | `null` | Grid filter: OData field compared with `eq` (`all` = no filter). |
| `clauseBuilder` | `ClauseBuilder<T> \| null` | `null` | Grid filter: custom clause for the picked value (overrides `field`). |
| `initial` | `T \| null` | `null` | Grid filter: value selected on load and restored by Clear; defaults to the first option. |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `valueChange` | `T` |  |

Live output of every snippet: `docs/index.html#segmented`.
