# Release notes

Newest first. One entry per packed version, written for the developers of the consumer apps (EINV, ATLAS). Rules: `CLAUDE.md` rule 15; the `version-tracker` subagent writes the entry.

## 1.1.0 (2026-11-25)

### Added

- `<ui-shared-nav-item>`: `link` is now optional. Without it the entry is an action the app handles on `(click)` (a sign-out at the end of the side menu). New input `danger` paints the entry red.

### Upgrading

- Point the app's `package.json` at `packages/borassoft-ui-components-1.1.0.tgz` and run `npm install`. Nothing to change in the app.

## 1.0.1 (2026-11-25)

### Fixed

- `<ui-shared-tour>`: the lit box now follows its element frame by frame. Before, it was measured once per step, so it sat on the wrong place when the menu scrolled by itself, when an image above the menu loaded late or when the page scrolled smoothly.
- `<ui-shared-tour>`: the lit box and the card land on the right place in an app that zooms its root (`html { zoom: 0.8 }`, as EINV does). Before, they drifted towards the top-left and came out smaller than the element.
- `<ui-shared-tour>`: the dimming is darker (`--ui-tour-backdrop`, default `rgba(0, 0, 0, 0.6)`), so the lit element stands out on a dark theme too.

### Upgrading

- Point the app's `package.json` at `packages/borassoft-ui-components-1.0.1.tgz` and run `npm install`. Nothing to change in the app.

## 1.0.0 (2026-11-25)

Version numbering restarts here. The earlier internal numbers (up to 2.2.0, the last packed tarball) are retired; from now on every version has an entry in this file.

### Upgrading

- Point the app's `package.json` at `packages/borassoft-ui-components-1.0.0.tgz` and run `npm install`. npm does not compare a `file:` tarball's version with the old one, so going from 2.x to 1.0.0 installs normally.
- Same code as 2.2.0: no renames or removals, an app that builds with 2.2.0 builds with 1.0.0.

### Added since 2.1.1 (first shipped as 2.2.0)

- Layout: `<ui-shared-tour>`, a first-visit guide (`steps: UiTourStep[]`, `[(open)]`; dims the page, lights the step's target, Skip / Back / Next card). New text key `tour.skip`.

### What 1.0.0 contains

- Buttons: button, icon button, button group, menu, menu item, button content.
- Display: icon, status chip, stat tile, display date, QR code, avatar, image, carousel, hint, inactive value.
- Feedback: confirm dialog, notifications, loading overlay, spinner, progress bar.
- Grid: grid, grid column, pager, grid export, bulk delete / restore, OData helpers.
- Inputs: text input, textarea input, select, multi-select, year select, date input, password field, checkbox, toggle, radio group, segmented, color swatches, file button, HTML editor.
- Layout: page header, breadcrumb, collapsible panel, side drawer, side panel, nav list (item, group), tabs (tab), divider, section title, app header, app footer, wizard, tour, menu hub, server down.
- Calendar: calendar.
- Core: theme service and theme styles, i18n tokens and `uiTranslate`, `uiMoney`, storage, pointer drag, form helpers and validators, grid-filter contract.
