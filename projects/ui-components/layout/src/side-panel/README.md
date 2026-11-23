# Side panel

Selector: `<ui-shared-side-panel>`  
Class: `UiSharedSidePanelComponent`  
Import: `import { UiSharedSidePanelComponent } from '@borassoft/ui-components/layout';`

## What it does

Generic show/hide + drag-resizable side panel for a shell layout. Consumers project the nav body and the main content via named slots:

The head row is where the collapse toggle lives (right edge); the nav body starts below it, so nothing in the list is ever covered. Without a head the row keeps the toggle's height only.

Behaviour:
- **Show / hide.** A toggle button collapses the panel to a slim rail. A second toggle at the rail edge expands it back to the saved width.
- **Drag-resize.** Grab the vertical handle on the right edge of the expanded panel and drag to set the width. Width is clamped to `[minWidth, maxWidth]`.
- **Persistence.** Both the collapsed flag and the current width are written to `localStorage` under `ui.sidePanel.<storageKey>` so each shell remembers its own layout independently across sessions.

The rail sticks below the host's header: set `--header-h` (or `--ui-sticky-top`). While dragging, `body` carries the `ui-resizing` class so the host can force the column-resize cursor globally.

## Features

- Collapsible, drag-resizable shell nav

### Collapsible, drag-resizable shell nav

```html
<div style="height: 320px; border: 1px solid var(--ui-line); --header-h: 0px">
  <ui-shared-side-panel storageKey="docs.shell" [defaultWidth]="220" [minWidth]="180" [maxWidth]="360">
    <div slot="head"><h2 class="ui-shared-side-panel__title">Admin</h2><div class="ui-shared-side-panel__subtitle">Acme Ltd</div></div>
    <div slot="nav">
      <ui-shared-nav-list>
        <ui-shared-nav-item link="/admin/companies" icon="apartment" labelKey="demo.nav.companies" />
        <ui-shared-nav-item link="/admin/users" icon="people" labelKey="demo.nav.users" />
      </ui-shared-nav-list>
    </div>
    <div slot="content" style="padding: 1rem">Main content. Drag the right edge of the panel, or collapse it.</div>
  </ui-shared-side-panel>
</div>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `storageKey` (required) | `string` |  | Unique storage key - e.g. "admin-shell". Required. |
| `defaultWidth` | `number` | `248` | Default expanded width (px) when nothing is in localStorage. |
| `minWidth` | `number` | `200` | Minimum drag width (px). Anything below clamps up. |
| `maxWidth` | `number` | `480` | Maximum drag width (px). Anything above clamps down. |

### Methods

| Name | Signature | Description |
|---|---|---|
| `toggleCollapsed` | `toggleCollapsed(): void` |  |
| `startDrag` | `startDrag(ev: PointerEvent): void` | Pointerdown on the resize handle - start tracking width. |

### Content slots

- `[slot=head]`
- `[slot=nav]`
- `[slot=content]`

Live output of every snippet: `docs/index.html#side-panel`.
