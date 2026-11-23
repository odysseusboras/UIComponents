# Image

Selector: `<ui-shared-image>`  
Class: `UiSharedImageComponent`  
Import: `import { UiSharedImageComponent } from '@borassoft/ui-components/display';`

## What it does

An image shown as it is (a logo, a brand mark, a preview): scaled to fit `height` x `maxWidth` with its aspect ratio kept, no frame, padding or background of its own. `fullWidth` fills its container's width instead, `height` then being the most it may grow. Without a `src`, or when it fails to load, it shows `fallback` (or nothing).

## Features

- Height and max width
- Fallback text
- Full width

### Height and max width

```html
<ui-shared-image [src]="logo" alt="Acme" [height]="24" />
<ui-shared-image [src]="logo" alt="Acme" [height]="48" />
<ui-shared-image [src]="logo" alt="Acme" [height]="48" [maxWidth]="60" />
```

### Fallback text

```html
<ui-shared-image [src]="null" fallback="Acme Ltd" />
<ui-shared-image src="/missing.png" fallback="Broken link" />
```

### Full width

```html
<div style="width: 300px; border: 1px dashed var(--ui-line)">
  <ui-shared-image [src]="photos[0]" fullWidth [height]="200" />
</div>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `src` | `string \| null \| undefined` | `null` |  |
| `alt` | `string` | `''` |  |
| `fallback` | `string \| null \| undefined` | `null` | Text shown instead of a missing or broken image; empty shows nothing. |
| `height` | `number` | `40` |  |
| `maxWidth` | `number \| null` | `null` | Defaults to four times the height. |
| `fullWidth` | `boolean` | `false` | Fill the container's width (aspect ratio kept, at most `height` tall). |

Live output of every snippet: `docs/index.html#image`.
