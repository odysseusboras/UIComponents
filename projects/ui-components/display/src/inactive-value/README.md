# Inactive value

Selector: `<ui-shared-inactive-value>`  
Class: `UiSharedInactiveValueComponent`  
Import: `import { UiSharedInactiveValueComponent } from '@borassoft/ui-components/display';`

## What it does

A stored reference to a lookup / organisation row, marked when that row has since been soft-deleted: the label is struck through and a small "inactive" mark follows it. Use it in grids and read-only views wherever old data may point to a value that is no longer offered.

## Features

- Active and soft-deleted reference

### Active and soft-deleted reference

```html
<p><ui-shared-inactive-value label="Attica" /></p>
<p><ui-shared-inactive-value label="Ionian Islands" [inactive]="true" /></p>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `label` | `string \| null \| undefined` | `''` |  |
| `inactive` | `boolean` | `false` |  |

Live output of every snippet: `docs/index.html#inactive-value`.
