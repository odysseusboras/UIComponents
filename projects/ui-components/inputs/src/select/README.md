# Select

Selector: `<ui-shared-select>`  
Class: `UiSharedSelectComponent`  
Import: `import { UiSharedSelectComponent } from '@borassoft/ui-components/inputs';`

## What it does

The one dropdown. The control holds the option VALUE.

- strict (default): a list with a search box on top, like `<ui-shared-multi-select>`: typing narrows the options (label or value, ignoring case and accents), arrows / Enter / click pick one. `nullable` adds an explicit "none".
- `freeText`: an editable field instead; typing filters the options the same way, and any typed text is a value too (codes, numbers the list may not have).

`disableWhenEmpty` disables the control while there are no options (cascade children); it re-enables only when the control's group is enabled.

Inside `<ui-shared-grid>` with `field` (or `[clauseBuilder]`) it is a grid filter; `storageKey` remembers the choice in the browser (the options must be known on init).

## Features

- Strict list with search
- Nullable, descriptions, inactive option
- Free text
- Empty list, remembered choice

### Strict list with search

```html
<ui-shared-select [control]="form.controls.country" labelKey="demo.country" [options]="countries" />
<p class="docs-out">value: {{ form.controls.country.value }}</p>
```

### Nullable, descriptions, inactive option

```html
<ui-shared-select [control]="form.controls.region" labelKey="demo.region" [options]="regions" nullable />
```

```ts
regions: SelectOption[] = [
  { value: 'att', label: 'Attica', description: 'Athens, Piraeus' },
  …
  { value: 'ion', label: 'Ionian Islands', inactive: true },   // shown only while it is the value
];
```

### Free text

```html
<ui-shared-select [control]="form.controls.mark" labelKey="demo.mark" [options]="marks" freeText inputMode="numeric" />
<p class="docs-out">value: {{ form.controls.mark.value }}</p>
```

### Empty list, remembered choice

```html
<ui-shared-select labelKey="demo.city" [options]="[]" disableWhenEmpty emptyHintKey="demo.pickCountry" />
<ui-shared-select labelKey="demo.country" [options]="countries" storageKey="docs.country" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` | `FormControl` |  | Optional when used as a grid filter. |
| `labelKey` (required) | `string` | `''` |  |
| `options` | `SelectOption<T>[]` |  |  |
| `freeText` | `boolean` | `false` | Accept typed text that matches no option. |
| `nullable` | `boolean` | `false` |  |
| `nullLabelKey` | `string` | `'common.none'` |  |
| `hintKey` | `string` |  |  |
| `hintText` | `string` |  | Already translated hint text - for hints built at runtime. |
| `emptyHintKey` | `string` |  |  |
| `disableWhenEmpty` | `boolean` | `false` |  |
| `inputMode` | `'text' \| 'numeric'` | `'text'` | Mobile keyboard hint (`numeric` for digit-only codes); it does not validate the value. |
| `field` | `string` |  | Grid filter: OData field compared with `eq` against the option value. |
| `clauseBuilder` | `ClauseBuilder<T>` |  | Grid filter: custom clause for the value (overrides `field`). |
| `initial` | `T \| null` | `null` | Grid filter: value selected on load and restored by Clear. |
| `storageKey` | `string` |  | Remember the choice in the browser under this key. |

### Content slots

- `[suffix]`

Live output of every snippet: `docs/index.html#select`.
