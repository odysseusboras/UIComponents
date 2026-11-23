# Confirm dialog

Selector: `<ui-shared-confirm-dialog>`  
Class: `UiSharedConfirmDialogComponent`  
Import: `import { UiSharedConfirmDialogComponent } from '@borassoft/ui-components/feedback';`

## What it does

Generic Yes / No dialog. Never open it directly - go through `UiConfirmService.confirm(data)` so every confirmation looks and behaves identically.

## Features

- Warn (default) with translation keys
- Primary, literal texts, custom buttons

### Warn (default) with translation keys

```html
<ui-shared-button variant="danger" icon="delete" label="Delete company" (click)="ask()" />
<p class="docs-out">{{ last() }}</p>
```

```ts
confirm = inject(UiConfirmService);
ask() {
  this.confirm.confirm({ titleKey: 'demo.confirm.title', messageKey: 'demo.confirm.message' })
    .subscribe(() => this.log('confirmed'));   // emits only on Yes
}
```

### Primary, literal texts, custom buttons

```html
<ui-shared-button variant="primary" label="Publish" (click)="askPrimary()" />
<p class="docs-out">{{ last() }}</p>
```

```ts
askPrimary() {
  this.confirm.confirm({
    titleText: 'Publish the report?', messageText: 'It becomes visible to the whole team.',
    variant: 'primary', confirmKey: 'demo.publish', cancelKey: 'common.cancel',
  }).subscribe(() => this.log('published'));
}
```

## API

### Methods

| Name | Signature | Description |
|---|---|---|
| `confirm` | `confirm(): void` |  |
| `cancel` | `cancel(): void ` |  |

Live output of every snippet: `docs/index.html#confirm`.
