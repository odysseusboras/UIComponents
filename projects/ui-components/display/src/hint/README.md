# Hint

Selector: `<ui-shared-hint>`  
Class: `UiSharedHintComponent`  
Import: `import { UiSharedHintComponent } from '@borassoft/ui-components/display';`

## What it does

The one explanation: an "i" icon with the text.
- `iconOnly`: just the icon, the text as its hover tooltip - the form inputs put it at the end of the field (`matSuffix`) and the checkbox / toggle / radio group / segmented after their label;
- otherwise the icon and the text on one line, cut with an ellipsis when it is longer than its box

## Features

- Text line, clamped with the whole text on hover
- Icon only (tooltip)
- Tones

### Text line, clamped with the whole text on hover

```html
<div style="max-width: 360px">
  <ui-shared-hint text="The logo shows on every invoice PDF and in the e-mails sent to your customers." />
  <ui-shared-hint [clamp]="false" text="Not clamped: this line wraps when it is longer than its box, so nothing is cut." />
</div>
```

### Icon only (tooltip)

```html
<label>VAT number <ui-shared-hint iconOnly text="9 digits, no country prefix" /></label>
```

### Tones

```html
<ui-shared-hint tone="warning" text="The certificate expires in 12 days." />
<ui-shared-hint tone="danger" text="The upload failed: the file is larger than 5 MB." />
<ui-shared-hint textKey="demo.hintKey" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `textKey` | `string` | `''` |  |
| `text` | `string` | `''` |  |
| `tone` | `UiHintTone` | `'muted'` |  |
| `iconOnly` | `boolean` | `false` |  |
| `clamp` | `boolean` | `true` | One line with an ellipsis, the whole text on hover (off for an error, which must stay readable). |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#hint`.
