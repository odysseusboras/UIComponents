# Loading overlay

Selector: `<ui-shared-loading-overlay>`  
Class: `UiSharedLoadingOverlayComponent`  
Import: `import { UiSharedLoadingOverlayComponent } from '@borassoft/ui-components/feedback';`

## What it does

App-wide loading overlay shown while `UiLoadingService` reports pending work. A slim progress bar slides across the top and a small floating card holds an animated ring; pointer input is blocked so the user can't fire conflicting actions until the request settles. Mount it once, in the root component.

## Features

- Grace period: fast work never flashes

### Grace period: fast work never flashes

```html
<ui-shared-loading-overlay />
<ui-shared-button label="Fast call (150 ms)" (click)="busy(150)" />
<ui-shared-button variant="primary" label="Slow call (2 s)" (click)="busy(2000)" />
```

```ts
loading = inject(UiLoadingService);
busy(ms: number) {
  this.loading.start();                          // blocks input at once
  setTimeout(() => this.loading.stop(), ms);     // the ring shows only after 250 ms
}
```

Live output of every snippet: `docs/index.html#loading-overlay`.
