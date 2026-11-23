# Multi-select

Selector: `<ui-shared-multi-select>`  
Class: `UiSharedMultiSelectComponent`  
Import: `import { UiSharedMultiSelectComponent } from '@borassoft/ui-components/inputs';`

## What it does

The one multi-value dropdown: the control holds an array of option VALUES. Inactive (soft-deleted) options are offered only while they are selected, struck through with a marker, exactly like `<ui-shared-select>` (D-55 of ATLAS). A search box sits on top of the panel: typing narrows the options (label, ignoring case and accents), the picks made so far stay. Three picks or more read «3 selected».

Inside `<ui-shared-grid>` with `field` (or `[clauseBuilder]`) it is a grid filter: rows matching ANY of the picked values.

## Features

- Array of values, search, count from three picks

### Array of values, search, count from three picks

```html
<ui-shared-multi-select [control]="form.controls.regions" labelKey="demo.regions" [options]="regions" hintKey="demo.regionsHint" />
<p class="docs-out">value: {{ form.controls.regions.value | json }}</p>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` | `FormControl<T[]> \| null` | `null` | Optional when used as a grid filter. |
| `labelKey` (required) | `string` |  |  |
| `options` (required) | `SelectOption<T>[]` |  |  |
| `hintKey` | `string` | `''` |  |
| `hintText` | `string` | `''` |  |
| `subscriptSizing` | `SubscriptSizing` | `'dynamic'` |  |
| `field` | `string \| null` | `null` | Grid filter: OData field compared with `eq` against each picked value (any of them). |
| `clauseBuilder` | `ClauseBuilder<T[]> \| null` | `null` | Grid filter: custom clause for the picked values (overrides `field`). |

Live output of every snippet: `docs/index.html#multi-select`.
