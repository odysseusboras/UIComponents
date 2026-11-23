# App footer

Selector: `<ui-shared-app-footer>`  
Class: `UiSharedAppFooterComponent`  
Import: `import { UiSharedAppFooterComponent } from '@borassoft/ui-components/layout';`

## What it does

Slim application footer: `[slot=start]` (copyright / owner), `[slot=links]` (terms, privacy, …), `[slot=end]` (version). Wraps on narrow screens.

## Features

- Start, links and end slots

### Start, links and end slots

```html
<ui-shared-app-footer>
  <span slot="start">© 2026 Borassoft</span>
  <ng-container slot="links"><a href="#app-footer">Terms</a><a href="#app-footer">Privacy</a></ng-container>
  <span slot="end">v2.1.1</span>
</ui-shared-app-footer>
```

## API

### Content slots

- `[slot=start]`
- `[slot=links]`
- `[slot=end]`

Live output of every snippet: `docs/index.html#app-footer`.
