# App header

Selector: `<ui-shared-app-header>`  
Class: `UiSharedAppHeaderComponent`  
Import: `import { UiSharedAppHeaderComponent } from '@borassoft/ui-components/layout';`

## What it does

The application's top bar: sticky, one row, three slots.

Height is `--header-h` (also the side panel's sticky offset). Helper classes for the slots' content live in the theme: `__brand`, `__mark`, `__wordmark`, `__sep`, `__user`, `__user-name`, `__user-role`.

## Features

- Brand, nav and actions slots

### Brand, nav and actions slots

```html
<ui-shared-app-header style="position: static">
  <a slot="brand" class="ui-shared-app-header__brand"><span class="ui-shared-app-header__mark">B</span><span class="ui-shared-app-header__wordmark">Borassoft</span></a>
  <nav slot="nav"><ui-shared-button variant="text" label="Invoices" /><ui-shared-button variant="text" label="Customers" /></nav>
  <div slot="actions" class="docs-row">
    <ui-shared-icon-button icon="dark_mode" size="md" tooltipKey="demo.theme" (click)="theme.toggle()" />
    <span class="ui-shared-app-header__user"><ui-shared-avatar name="Odysseas Boras" />
      <span class="ui-shared-app-header__user-text"><span class="ui-shared-app-header__user-name">Odysseas Boras</span><span class="ui-shared-app-header__user-role">Admin</span></span></span>
  </div>
</ui-shared-app-header>
```

## API

### Content slots

- `[slot=brand]`
- `[slot=nav]`
- `[slot=actions]`

Live output of every snippet: `docs/index.html#app-header`.
