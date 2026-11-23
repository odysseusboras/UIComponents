# Status chip

Selector: `<ui-shared-status-chip>`  
Class: `UiSharedStatusChipComponent`  
Import: `import { UiSharedStatusChipComponent } from '@borassoft/ui-components/display';`

## What it does

The one status/state pill, so every grid, detail page and drawer renders state identically.

## Features

- Tones
- Icon, dot, outline, large
- Tooltip and activeTone()

### Tones

```html
<ui-shared-status-chip tone="ok">Active</ui-shared-status-chip>
<ui-shared-status-chip tone="warn">Pending</ui-shared-status-chip>
<ui-shared-status-chip tone="bad">Rejected</ui-shared-status-chip>
<ui-shared-status-chip tone="info">Draft</ui-shared-status-chip>
<ui-shared-status-chip tone="muted">Archived</ui-shared-status-chip>
```

### Icon, dot, outline, large

```html
<ui-shared-status-chip tone="ok" icon="check_circle">Submitted</ui-shared-status-chip>
<ui-shared-status-chip tone="bad" dot>Offline</ui-shared-status-chip>
<ui-shared-status-chip tone="info" outline>Beta</ui-shared-status-chip>
<ui-shared-status-chip tone="warn" size="lg" icon="schedule">Waiting for approval</ui-shared-status-chip>
```

### Tooltip and activeTone()

```html
<ui-shared-status-chip tone="bad" dot tooltip="The tax office rejected the XML (code 204)">Error</ui-shared-status-chip>
<ui-shared-status-chip [tone]="activeTone(false)">Active</ui-shared-status-chip>
<ui-shared-status-chip [tone]="activeTone(true)">Deleted</ui-shared-status-chip>
```

```ts
import { activeTone } from '@borassoft/ui-components/display';
activeTone = activeTone;   // isDeleted → 'bad', otherwise 'ok'
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `tone` | `StatusTone` | `'muted'` |  |
| `icon` | `string` | `''` | Optional leading Material icon name. |
| `dot` | `boolean` | `false` | Leading state dot instead of an icon. |
| `size` | `'sm' \| 'lg'` | `'sm'` |  |
| `tooltip` | `string` | `''` | Tooltip text (already translated). Adds `cursor: help`. |
| `outline` | `boolean` | `false` | Transparent fill with a tinted border. |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#status-chip`.
