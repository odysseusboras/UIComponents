# Icon

Selector: `<ui-shared-icon>`  
Class: `UiSharedIconComponent`  
Import: `import { UiSharedIconComponent } from '@borassoft/ui-components/display';`

## What it does

A Material Symbols icon by name. `size` sm 18px / md 24px / lg 32px, `tone` colours it, `badge` shows a count (hidden when empty or 0).

## Features

- Sizes
- Tones
- Badge

### Sizes

```html
<ui-shared-icon name="receipt_long" size="sm" />
<ui-shared-icon name="receipt_long" size="md" />
<ui-shared-icon name="receipt_long" size="lg" />
```

### Tones

```html
@for (t of ['inherit', 'muted', 'accent', 'danger', 'success', 'warning', 'info']; track t) {
  <ui-shared-icon name="circle" [tone]="$any(t)" />
}
```

### Badge

```html
<ui-shared-icon name="notifications" [badge]="3" />
<ui-shared-icon name="mail" badge="99+" />
<ui-shared-icon name="inbox" [badge]="0" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `name` (required) | `string` |  |  |
| `size` | `UiIconSize` | `'md'` |  |
| `tone` | `UiIconTone` | `'inherit'` |  |
| `badge` | `number \| string \| null \| undefined` | `null` |  |

Live output of every snippet: `docs/index.html#icon`.
