# Text input

Selector: `<ui-shared-text-input>`  
Class: `UiSharedTextInputComponent`  
Import: `import { UiSharedTextInputComponent } from '@borassoft/ui-components/inputs';`

## What it does

The one single-line input: text, email, number, tel, url. Takes the FormControl directly; the label / hint / errors are translation keys resolved through UI_TRANSLATE. Project `[suffix]` / `[prefix]` content for icons, buttons or unit text.

Inside `<ui-shared-grid>` with `[fields]` it is a free-text grid filter (`contains` on any of the fields; Enter runs the grid's Search).

## Features

- Form control, required, max length, hint
- Types, prefix and suffix
- Read-only
- As a grid filter

### Form control, required, max length, hint

```html
<ui-shared-text-input [control]="form.controls.name" labelKey="demo.name" maxlength="50" hintKey="demo.nameHint" />
<ui-shared-text-input [control]="touchedName" labelKey="demo.name" />
```

### Types, prefix and suffix

```html
<ui-shared-text-input [control]="form.controls.email" labelKey="demo.email" type="email" autocomplete="email" />
<ui-shared-text-input [control]="form.controls.amount" labelKey="demo.amount" type="number" min="0" step="0.01">
  <span suffix>€</span>
</ui-shared-text-input>
<ui-shared-text-input labelKey="demo.search" type="search" placeholderKey="demo.searchPlaceholder">
  <ui-shared-icon prefix name="search" size="sm" />
</ui-shared-text-input>
```

### Read-only

```html
<ui-shared-text-input [control]="form.controls.email" labelKey="demo.email" readonly hintText="Ask an admin to change it" />
```

### As a grid filter

```html
<p>See <a href="#grid">Grid → Filters</a>: <code>[fields]</code> turns it into <code>contains()</code> on any of the fields.</p>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` | `FormControl<any> \| null` | `null` | Optional when used as a grid filter. |
| `labelKey` (required) | `string` |  |  |
| `type` | `TextInputType` | `'text'` |  |
| `hintKey` | `string` | `''` |  |
| `hintText` | `string` | `''` | Already translated hint text - for hints built at runtime. |
| `placeholderKey` | `string` | `''` |  |
| `maxlength` | `number \| string \| null` | `null` |  |
| `min` | `number \| string \| null` | `null` |  |
| `max` | `number \| string \| null` | `null` |  |
| `step` | `number \| string \| null` | `null` |  |
| `inputMode` | `string` | `''` |  |
| `autocomplete` | `string` | `''` |  |
| `readonly` | `boolean` | `false` |  |
| `subscriptSizing` | `SubscriptSizing` | `'dynamic'` |  |
| `fields` | `string[]` | `[]` | Grid filter: OData fields matched with `contains`. |
| `clauseBuilder` | `ClauseBuilder<string> \| null` | `null` | Grid filter: custom clause for the typed text (overrides `fields`). |

### Content slots

- `[prefix]`
- `[suffix]`

Live output of every snippet: `docs/index.html#text-input`.
