# Menu item

Selector: `<ui-shared-menu-item>`  
Class: `UiSharedMenuItemComponent`  
Import: `import { UiSharedMenuItemComponent } from '@borassoft/ui-components/buttons';`

## What it does

One entry of `<ui-shared-menu>` (row actions, user menu). `danger` paints it red. Listen to `(click)` on the host; a disabled item never emits. With neither `labelKey` nor `label`, projected content is the row (rich notification rows).

## Features

- Icon, danger, disabled, link

### Icon, danger, disabled, link

```html
<ui-shared-menu>
  <ui-shared-button slot="trigger" label="Open menu" />
  <ui-shared-menu-item icon="edit" labelKey="common.edit" />
  <ui-shared-menu-item icon="link" label="Go to companies" link="/admin/companies" />
  <ui-shared-menu-item icon="lock" label="Locked" disabled />
  <ui-shared-menu-item icon="delete" labelKey="common.delete" danger />
</ui-shared-menu>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `icon` | `string` | `''` |  |
| `labelKey` | `string` | `''` |  |
| `label` | `string` | `''` |  |
| `danger` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `link` | `string \| any[] \| null` | `null` | Navigates instead of emitting; renders an anchor. |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#menu-item`.
