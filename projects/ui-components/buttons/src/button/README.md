# Button

Selector: `<ui-shared-button>`  
Class: `UiSharedButtonComponent`  
Import: `import { UiSharedButtonComponent } from '@borassoft/ui-components/buttons';`

## What it does

The one text button. Every look is a `variant`, every height a `size`; the styles live in the library theme (`.ui-shared-button`).

- `primary`: filled accent (save, create, submit)
- `secondary`: outlined neutral (cancel, export, secondary actions)
- `accent`: outlined accent (open, sync)
- `danger`: outlined red (delete, deactivate)
- `danger-filled`: filled red (destructive primary)
- `text`: borderless (reset, whole month)
- `pill`: compact rounded header pill (context switchers: icon + name + caret as content)

Renders an `<a>` when `routerLink` is set, a spinner + `loadingKey` while `loading`. With neither `labelKey` nor `label`, projected content is the label (avatar + name, custom chrome). Put it in `[slot=trigger]` of `<ui-shared-menu>` to open a menu.

## Features

- Variants
- Sizes
- Icons and translated labels
- Loading and disabled
- Router link and full width
- Projected content as the label
- Click and submit

### Variants

```html
<ui-shared-button variant="primary" label="Primary" />
<ui-shared-button variant="secondary" label="Secondary" />
<ui-shared-button variant="accent" label="Accent" />
<ui-shared-button variant="danger" label="Danger" />
<ui-shared-button variant="danger-filled" label="Danger filled" />
<ui-shared-button variant="text" label="Text" />
<ui-shared-button variant="pill" icon="apartment" iconEnd="expand_more" label="Acme Ltd" />
```

### Sizes

```html
<ui-shared-button variant="primary" size="sm" label="Small" />
<ui-shared-button variant="primary" size="md" label="Medium" />
<ui-shared-button variant="primary" size="lg" label="Large" />
```

### Icons and translated labels

```html
<ui-shared-button variant="primary" icon="add" labelKey="demo.add" />
<ui-shared-button iconEnd="arrow_forward" labelKey="wizard.next" />
<ui-shared-button icon="download" label="Export" tooltipKey="demo.exportHint" />
```

### Loading and disabled

```html
<ui-shared-button variant="primary" [loading]="true" loadingKey="common.saving" labelKey="common.save" />
<ui-shared-button variant="primary" [loading]="true" labelKey="common.save" />
<ui-shared-button variant="primary" disabled labelKey="common.save" />
```

### Router link and full width

```html
<ui-shared-button variant="accent" icon="open_in_new" label="Open companies" routerLink="/admin/companies" [queryParams]="{ page: 2 }" />
<ui-shared-button variant="primary" block label="Sign in" />
```

### Projected content as the label

```html
<ui-shared-button variant="pill">
  <ui-shared-avatar name="Odysseas Boras" /> Odysseas
</ui-shared-button>
```

### Click and submit

```html
<form (ngSubmit)="log('submitted')">
  <ui-shared-button label="Click me" (click)="log('clicked')" />
  <ui-shared-button variant="primary" type="submit" label="Submit" />
</form>
<p class="docs-out">{{ last() }}</p>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `variant` | `UiButtonVariant` | `'secondary'` |  |
| `size` | `UiButtonSize` | `'md'` |  |
| `labelKey` | `string` | `''` | Translation key of the label; `label` is the raw-text alternative. |
| `label` | `string` | `''` |  |
| `icon` | `string` | `''` | Material icon before the label; `iconEnd` puts it after. |
| `iconEnd` | `string` | `''` |  |
| `type` | `'button' \| 'submit'` | `'button'` |  |
| `disabled` | `boolean` | `false` |  |
| `loading` | `boolean` | `false` | Shows a spinner and, when set, `loadingKey` instead of the label; the button is disabled meanwhile. |
| `loadingKey` | `string` | `''` |  |
| `tooltipKey` | `string` | `''` |  |
| `routerLink` | `string \| any[] \| null` | `null` | Renders an anchor instead of a button. |
| `queryParams` | `Record<string, unknown> \| null` | `null` |  |
| `block` | `boolean` | `false` | Full-width (auth forms). |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#button`.
