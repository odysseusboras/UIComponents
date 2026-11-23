# Theme service

Class: `UiThemeService`  
Import: `import { UiThemeService } from '@borassoft/ui-components';`

## What it does

Light / dark theme state. Mirrors the active theme to `<html data-theme="light|dark">` (the host's stylesheet keys its dark tokens off that attribute) and persists it; the first value comes from storage, then from `prefers-color-scheme`.

## Features

- Light / dark, persisted

### Light / dark, persisted

```html
<ui-shared-segmented [options]="[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]"
                     [value]="theme.theme()" (valueChange)="theme.set($any($event))" />
<ui-shared-button icon="contrast" label="Toggle" (click)="theme.toggle()" />
<p class="docs-out">&lt;html data-theme="{{ theme.theme() }}"&gt;</p>
```

```ts
theme = inject(UiThemeService);
```

## API

### Methods

| Name | Signature | Description |
|---|---|---|
| `toggle` | `toggle(): void` |  |

Live output of every snippet: `docs/index.html#theme`.
