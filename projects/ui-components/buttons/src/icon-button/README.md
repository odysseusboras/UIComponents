# Icon button

Selector: `<ui-shared-icon-button>`  
Class: `UiSharedIconButtonComponent`  
Import: `import { UiSharedIconButtonComponent } from '@borassoft/ui-components/buttons';`

## What it does

Square icon-only button; `tooltipKey` doubles as the accessible name. `size="sm"` (32px) is the inline row action (remove line, open row); `size="md"` (40px) the toolbar one. `tone="danger"` turns red on hover, `tone="accent"` is always accent (favourite on). `[pressed]` makes it a toggle button.

## Features

- Tones
- Sizes
- Badge, toggle and disabled

### Tones

```html
<ui-shared-icon-button icon="edit" tooltipKey="common.edit" />
<ui-shared-icon-button icon="delete" tone="danger" tooltipKey="common.delete" />
<ui-shared-icon-button icon="star" tone="accent" tooltipKey="demo.favourite" />
<ui-shared-icon-button icon="warning" tone="warning" tooltipKey="demo.warning" />
```

### Sizes

```html
<ui-shared-icon-button icon="settings" size="sm" tooltipKey="demo.settings" />
<ui-shared-icon-button icon="settings" size="md" tooltipKey="demo.settings" />
```

### Badge, toggle and disabled

```html
<ui-shared-icon-button icon="notifications" size="md" [badge]="4" tooltipKey="demo.notifications" />
<ui-shared-icon-button icon="star" tone="accent" [pressed]="fav" (click)="fav = !fav" tooltipKey="demo.favourite" />
<ui-shared-icon-button icon="delete" tone="danger" disabled tooltipKey="common.delete" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `icon` (required) | `string` |  |  |
| `tooltipKey` (required) | `string` |  |  |
| `tone` | `UiIconButtonTone` | `'default'` |  |
| `size` | `'sm' \| 'md'` | `'sm'` |  |
| `type` | `'button' \| 'submit'` | `'button'` |  |
| `disabled` | `boolean` | `false` |  |
| `badge` | `number \| string \| null \| undefined` | `null` | Count bubble on the icon (notifications); hidden when null / 0. |
| `pressed` | `boolean \| null` | `null` | Toggle state (favourite on / off): sets `aria-pressed` on the inner button; null leaves it off (a plain action). |

Live output of every snippet: `docs/index.html#icon-button`.
