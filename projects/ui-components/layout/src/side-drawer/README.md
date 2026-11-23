# Side drawer

Selector: `<ui-shared-side-drawer>`  
Class: `UiSharedSideDrawerComponent`  
Import: `import { UiSharedSideDrawerComponent } from '@borassoft/ui-components/layout';`

## What it does

Generic slide-in side drawer - the replacement for edit/detail popup dialogs. Distinct from `<ui-shared-side-panel>`, which is the collapsible LEFT shell nav. Project the body as default content and the footer buttons into `[slot=actions]` (right-aligned). Controlled by the parent via `[open]` + `(close)`; closes on backdrop click or Escape.

The host element is re-parented to `<body>` on init so its fixed-position overlay is viewport-relative - otherwise a transformed/stacking-context ancestor (the Material sidenav content) traps it BELOW the sticky app header and hides the drawer's own header. Keep this; removing it re-introduces that bug everywhere.

Typical use from a grid's row-click (`<ui-shared-grid (rowClick)>`).

## Features

- Edit form in a drawer
- Large or fixed width

### Edit form in a drawer

```html
<ui-shared-button variant="primary" label="Edit person" (click)="drawerOpen.set(true)" />
<ui-shared-side-drawer [open]="drawerOpen()" titleKey="demo.editPerson" size="md" (close)="drawerOpen.set(false)">
  <ui-shared-text-input [control]="form.controls.name" labelKey="demo.name" />
  <ui-shared-text-input [control]="form.controls.email" labelKey="demo.email" type="email" />
  <ui-shared-button slot="actions" labelKey="common.cancel" (click)="drawerOpen.set(false)" />
  <ui-shared-button slot="actions" variant="primary" labelKey="common.save" (click)="drawerOpen.set(false)" />
</ui-shared-side-drawer>
```

### Large or fixed width

```html
<ui-shared-button label="Large drawer" (click)="drawerOpen.set(true)" />
<ui-shared-side-drawer [open]="drawerOpen()" titleKey="demo.details" size="lg" (close)="drawerOpen.set(false)">
  <p>size="lg", or [width]="'720px'" for an exact width.</p>
</ui-shared-side-drawer>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `false` |  |
| `titleKey` | `string` | `''` |  |
| `width` | `string \| null` | `null` | Explicit drawer width on wide screens (overrides `size`); goes full-width on narrow ones via CSS. |
| `size` | `'md' \| 'lg'` | `'md'` | md = standard edit form (default); lg = wide forms / multi-column detail. |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `close` | `void` |  |

### Content slots

- `(default)`
- `[slot=actions]`

Live output of every snippet: `docs/index.html#side-drawer`.
