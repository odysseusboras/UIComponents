# Release notes

Newest first. One entry per packed version, written for the developers of the consumer apps (EINV, ATLAS). Rules: `CLAUDE.md` rule 15; the `version-tracker` subagent writes the entry.

## 1.4.0 (2026-12-16)

### Added

- `<ui-shared-display-date mode="month">` renders the PERIOD a date falls in ("November 2026") from the new `UI_MONTH_FORMAT` token (default `LLLL yyyy`). A month is a period, not a point in time, so it is the one other thing this component renders; `mode="date"` is still accepted and still renders the full timestamp, because there is deliberately no date-without-time format.
- `uiFormatDate(value, locale, format)` in the primary entry: the same code path the component uses, for the places a component cannot go (a chart axis label, a tooltip string, an export cell), so text built in TypeScript and dates rendered in a template cannot drift apart. Returns null for a value it cannot parse.
- `UI_MONTH_NAME_FORMAT` (default `LLLL`) and `UI_MONTH_SHORT_FORMAT` (default `LLL`): the bare month name and its short form, for a period cell and for a chart axis where the full name does not fit. Together with `UI_MONTH_FORMAT` these are the only month labels an app renders, so no app writes a date format of its own.

### Changed

- The empty rendering of `<ui-shared-display-date>` and `<ui-shared-stat-tile>`, and the `common.none` default text, are a plain hyphen instead of an em dash: the consumer apps forbid that character in anything a user reads, and these three were rendering it from inside the library.

## 1.3.0 (2026-12-07)

### Added

- `<ui-shared-period-picker>` (`@borassoft/ui-components/inputs`, `UiSharedPeriodPickerComponent`): the year + period picker of a page header, moved out of EINV (overview, income and expense book). Inputs `storagePrefix` (required) and `years`; two-way `[(span)]` and `[(year)]`. The choices are remembered under `<storagePrefix>.span` / `<storagePrefix>.year`.
- Helpers in the primary entry: `UiPeriodSpan`, `UI_PERIOD_SPANS`, `UI_THIS_YEAR`, `uiStoredPeriod(prefix)`, `uiYearlessSpan(span)`, `uiPeriodRange(span, year)` (local-midnight ISO bounds, `all` = `{}`).
- Text keys `core.period.label`, `core.period.yearLabel`, `core.period.today`, `core.period.month`, `core.period.year`, `core.period.q1` to `core.period.q4`, `core.period.all` (English defaults; translate them in the app).

### Upgrading

- Point the app's `package.json` at `packages/borassoft-ui-components-1.3.0.tgz` and run `npm install`. Nothing changes for an app that does not use the picker. EINV: replace `<app-period-picker>` and `shared/period-range.ts` with the library ones and add the `core.period.*` texts in Greek.

## 1.2.0 (2026-11-26)

### Changed

- `withUiHealthGuard`: leaving the server-down page now loads the wanted page afresh (a full page load) instead of routing to it. What an app reads once at start (settings, branding, the signed-in user) failed while the server was unreachable, so the app came back with a shell that was never set up: in EINV it showed signed out. The reload also covers the browser's Back button on that page. An app loses the state it kept in memory across the outage; nothing else changes.

### Upgrading

- Point the app's `package.json` at `packages/borassoft-ui-components-1.2.0.tgz` and run `npm install`. The server-down route must be inside the routes passed to `withUiHealthGuard` (it is in EINV; check it in ATLAS). An app that reloaded by hand after an outage (EINV's `reloadAfterServerDown`) deletes that code. A test that leaves the server-down route now reloads the test page.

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
