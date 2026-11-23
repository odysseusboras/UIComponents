# Progress bar

Selector: `<ui-shared-progress-bar>`  
Class: `UiSharedProgressBarComponent`  
Import: `import { UiSharedProgressBarComponent } from '@borassoft/ui-components/feedback';`

## What it does

Thin loading bar: indeterminate by default, determinate when `value` (0-100) is set.

## Features

- Determinate and indeterminate

### Determinate and indeterminate

```html
<ui-shared-progress-bar [value]="progress()" />
<ui-shared-button size="sm" label="+10" (click)="progress.set((progress() + 10) % 110)" />
<br><br>
<ui-shared-progress-bar />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `value` | `number \| null` | `null` |  |

Live output of every snippet: `docs/index.html#progress-bar`.
