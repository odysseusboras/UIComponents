# File button

Selector: `<ui-shared-file-button>`  
Class: `UiSharedFileButtonComponent`  
Import: `import { UiSharedFileButtonComponent } from '@borassoft/ui-components/inputs';`

## What it does

The one file input: a button that opens the native picker and emits the chosen file(s). The hidden `<input type="file">` is reset after each pick so choosing the same file twice still emits.

Like ui-shared-button, `loading` shows a spinner and `loadingKey` (when set) and disables it.

## Features

- Pick files
- Loading, disabled, colour

### Pick files

```html
<ui-shared-file-button labelKey="demo.upload" accept="image/*" (filesSelected)="pickFiles($event)" />
<ui-shared-file-button labelKey="demo.uploadMany" icon="attach_file" variant="stroked" multiple (filesSelected)="pickFiles($event)" />
<p class="docs-out">{{ last() }}</p>
```

### Loading, disabled, colour

```html
<ui-shared-file-button labelKey="demo.upload" [loading]="true" loadingKey="demo.importing" />
<ui-shared-file-button labelKey="demo.upload" disabled />
<ui-shared-file-button labelKey="demo.upload" color="warn" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `labelKey` (required) | `string` |  |  |
| `icon` | `string` | `'upload'` |  |
| `accept` | `string` | `''` | Native `accept` filter, e.g. `image/*` or `.pdf,.xml`. |
| `multiple` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `loading` | `boolean` | `false` | Shows a spinner and, when set, `loadingKey` instead of the label; the button is disabled meanwhile. |
| `loadingKey` | `string` | `''` |  |
| `variant` | `'flat' \| 'stroked'` | `'flat'` |  |
| `color` | `'primary' \| 'accent' \| 'warn' \| undefined` | `'primary'` |  |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `filesSelected` | `File[]` |  |

Live output of every snippet: `docs/index.html#file-button`.
