# Section title

Selector: `<ui-shared-section-title>`  
Class: `UiSharedSectionTitleComponent`  
Import: `import { UiSharedSectionTitleComponent } from '@borassoft/ui-components/layout';`

## What it does

The title of a group of fields or rows inside a panel ("Identity", "Tax details", "Prices"): small caps over a hairline, with room above and below. `labelKey` goes through `uiTranslate`; `label` is a text already translated.

## Features

- Group title over a hairline

### Group title over a hairline

```html
<ui-shared-section-title labelKey="demo.identity" />
<ui-shared-text-input [control]="form.controls.name" labelKey="demo.name" />
<ui-shared-section-title label="Contact" />
<ui-shared-text-input [control]="form.controls.email" labelKey="demo.email" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `labelKey` | `string` | `''` |  |
| `label` | `string` | `''` |  |

Live output of every snippet: `docs/index.html#section-title`.
