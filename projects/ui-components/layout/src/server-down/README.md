# Server down

Selector: `<ui-shared-server-down>`  
Class: `UiSharedServerDownComponent`  
Import: `import { UiSharedServerDownComponent } from '@borassoft/ui-components/layout';`

## What it does

The page `withUiHealthGuard` opens while the backend is unreachable: retries every 30 s (or on demand), then loads the wanted route afresh (a full page load, so the app's start-up runs against the live server).

## Features

- Retry page behind withUiHealthGuard

### Retry page behind withUiHealthGuard

```html
<ui-shared-server-down />
```

```ts
// app.routes.ts
export const routes = withUiHealthGuard([...appRoutes, { path: UI_SERVER_DOWN_PATH, component: UiSharedServerDownComponent }]);
// app.config.ts
{ provide: UI_HEALTH_URL, useValue: `${environment.api}/health` }
```

Live output of every snippet: `docs/index.html#server-down`.
