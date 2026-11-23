# Button content

Selector: `<ui-shared-button-content>`  
Class: `UiSharedButtonContentComponent`  
Import: `import { UiSharedButtonContentComponent } from '@borassoft/ui-components/buttons';`

## What it does

The inside of every clickable row: leading icon (or spinner while loading), label, trailing icon. Shared by button, menu item and nav item so they line up identically. With no `labelKey` / `label` the projected content is the label.

## Features

- Icon, label, trailing icon, loading

### Icon, label, trailing icon, loading

```html
<ui-shared-button-content icon="cloud_upload" label="Upload" iconEnd="chevron_right" />
<br>
<ui-shared-button-content [loading]="true" loadingKey="common.saving" label="Save" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `icon` | `string` | `''` |  |
| `iconEnd` | `string` | `''` |  |
| `labelKey` | `string` | `''` |  |
| `label` | `string` | `''` |  |
| `loading` | `boolean` | `false` |  |
| `loadingKey` | `string` | `''` |  |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#button-content`.
