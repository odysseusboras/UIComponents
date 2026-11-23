# Menu

Selector: `<ui-shared-menu>`  
Class: `UiSharedMenuComponent`  
Import: `import { UiSharedMenuComponent } from '@borassoft/ui-components/buttons';`

## What it does

Dropdown menu: the trigger is whatever you project into `[slot=trigger]` (a ui-shared-button / icon-button), the rest is the panel content (`<ui-shared-menu-item>`, `<ui-shared-divider>`, or custom rows). Arrow / Home / End keys move between the rows, Escape closes.

## Features

- Trigger and items
- Aligned to the end, icon trigger
- Wide and flush panel with custom rows

### Trigger and items

```html
<ui-shared-menu (opened)="log('opened')" (closed)="log('closed')">
  <ui-shared-button slot="trigger" iconEnd="arrow_drop_down" label="Actions" />
  <ui-shared-menu-item icon="edit" labelKey="common.edit" (click)="log('edit')" />
  <ui-shared-menu-item icon="content_copy" label="Duplicate" (click)="log('duplicate')" />
  <ui-shared-divider />
  <ui-shared-menu-item icon="delete" labelKey="common.delete" danger (click)="log('delete')" />
</ui-shared-menu>
<p class="docs-out">{{ last() }}</p>
```

### Aligned to the end, icon trigger

```html
<ui-shared-menu align="end">
  <ui-shared-icon-button slot="trigger" icon="more_vert" tooltipKey="core.grid.rowActions" />
  <ui-shared-menu-item icon="open_in_new" label="Open" link="/admin/companies" />
  <ui-shared-menu-item icon="archive" label="Archive" disabled />
</ui-shared-menu>
```

### Wide and flush panel with custom rows

```html
<ui-shared-menu wide flush>
  <ui-shared-icon-button slot="trigger" icon="notifications" size="md" [badge]="2" tooltipKey="demo.notifications" />
  <ui-shared-menu-item>
    <div><b>Invoice 2026-114 submitted</b><br><small>2 minutes ago</small></div>
  </ui-shared-menu-item>
  <ui-shared-menu-item>
    <div><b>Export ready</b><br><small>1 hour ago</small></div>
  </ui-shared-menu-item>
</ui-shared-menu>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `align` | `'start' \| 'end'` | `'start'` | Which edge of the trigger the panel aligns to. |
| `panelClass` | `string` | `''` | Extra class on the overlay panel (for app-level width / layout rules). |
| `flush` | `boolean` | `false` | No inner padding (rows carry their own). |
| `wide` | `boolean` | `false` | Wide panel capped to the viewport, scrolls inside (notification feeds). |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `opened` | `void` |  |
| `closed` | `void` |  |

### Content slots

- `[slot=trigger]`
- `(default)`

Live output of every snippet: `docs/index.html#menu`.
