# QR code

Selector: `<ui-shared-qr-code>`  
Class: `UiSharedQrCodeComponent`  
Import: `import { UiSharedQrCodeComponent } from '@borassoft/ui-components/display';`

## What it does

Renders a string (e.g. a verification URL) as an actual QR code. Pure client-side, zero network: qrcode-generator builds a scalable SVG that fills the host box (size it from the parent).

## Features

- Sized by its parent

### Sized by its parent

```html
<div class="docs-row">
  <ui-shared-qr-code value="https://borassoft.com/verify/2026-114" style="width: 96px; height: 96px" />
  <ui-shared-qr-code value="https://borassoft.com/verify/2026-114" style="width: 160px; height: 160px" />
</div>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `value` (required) | `string` |  | The payload to encode. |

Live output of every snippet: `docs/index.html#qr-code`.
