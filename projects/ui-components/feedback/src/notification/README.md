# Notifications

Class: `UiNotificationService`  
Import: `import { UiNotificationService } from '@borassoft/ui-components/feedback';`

## What it does

Single entry point for transient user feedback. Wraps {@link MatSnackBar} so callers don't need to know about durations, panel classes or positioning.

Defaults (all top-center): success / info 3s, warn 5s, error 6s.

Snackbar panels render in the CDK overlay, outside any component scope, so their colours come from the global theme (`ui-shared-toast--success|info|warn|error`).

## Features

- Success, info, warn, error

### Success, info, warn, error

```html
<ui-shared-button label="Success" (click)="notify.success('Saved')" />
<ui-shared-button label="Info" (click)="notify.info('3 new invoices')" />
<ui-shared-button label="Warn" (click)="notify.warn('The certificate expires soon')" />
<ui-shared-button label="Error" (click)="notify.error('Could not reach the server')" />
<ui-shared-button label="Custom duration" (click)="notify.info('Stays 10 s', { duration: 10000 })" />
```

```ts
notify = inject(UiNotificationService);
```

## API

### Methods

| Name | Signature | Description |
|---|---|---|
| `success` | `success(message: string, opts?: Partial<MatSnackBarConfig>): void` |  |
| `info` | `info(message: string, opts?: Partial<MatSnackBarConfig>): void` |  |
| `warn` | `warn(message: string, opts?: Partial<MatSnackBarConfig>): void` |  |
| `error` | `error(message: string, opts?: Partial<MatSnackBarConfig>): void` |  |

Live output of every snippet: `docs/index.html#notification`.
