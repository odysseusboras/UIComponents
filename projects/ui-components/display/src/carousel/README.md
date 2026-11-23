# Carousel

Selector: `<ui-shared-carousel>`  
Class: `UiSharedCarouselComponent`  
Import: `import { UiSharedCarouselComponent } from '@borassoft/ui-components/display';`

## What it does

Image carousel: the images crossfade one after the other; arrows and a dot per image pick one by hand. Projected content sits on top of the images (a hero's title and buttons) and the host styles any veil it wants between the two through `--ui-carousel-veil`.

## Features

- Auto-play with content on top
- Manual only

### Auto-play with content on top

```html
<ui-shared-carousel [images]="photos" [interval]="3000" style="height: 220px; --ui-carousel-veil: rgba(0,0,0,.25)">
  <h2 style="color: #fff; margin: 0">Find people to climb with</h2>
</ui-shared-carousel>
```

### Manual only

```html
<ui-shared-carousel [images]="photos" [interval]="0" style="height: 160px" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `images` (required) | `string[]` |  |  |
| `interval` | `number` | `7000` | Milliseconds between two images; 0 = no auto-play. |

### Methods

| Name | Signature | Description |
|---|---|---|
| `current` | `current()  (signal)` |  |
| `step` | `step(by: number): void` |  |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#carousel`.
