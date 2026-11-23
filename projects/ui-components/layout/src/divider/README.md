# Divider

Selector: `<ui-shared-divider>`  
Class: `UiSharedDividerComponent`  
Import: `import { UiSharedDividerComponent } from '@borassoft/ui-components/layout';`

## What it does

Hairline rule between sections or menu groups; `vertical` for toolbars.

## Features

- Horizontal and vertical

### Horizontal and vertical

```html
<p>Above</p>
<ui-shared-divider />
<p>Below</p>
<div class="docs-row" style="height: 32px; align-items: center">
  Bold <ui-shared-divider vertical /> Italic <ui-shared-divider vertical /> Underline
</div>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `vertical` | `boolean` | `false` |  |

Live output of every snippet: `docs/index.html#divider`.
