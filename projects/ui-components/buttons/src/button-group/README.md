# Button group

Selector: `<ui-shared-button-group>`  
Class: `UiSharedButtonGroupComponent`  
Import: `import { UiSharedButtonGroupComponent } from '@borassoft/ui-components/buttons';`

## What it does

The action row: wraps buttons with a uniform gap, wraps on narrow screens. `align` end (default: form actions), start (inline toolbars), between (back + actions), center (empty states). `divided` adds the top rule + spacing of a form footer. `stack` lists the buttons vertically; `stack="narrow"` only while the group itself is narrower than the theme's breakpoint (640px): a row in a wide column, a stack in a side bar or on a phone. The narrow group measures its own width, so it must sit where its parent gives it one (a block, not a shrink-to-fit flex item).

## Features

- Alignment
- Divided form footer
- Stacked
- Stack only when narrow

### Alignment

```html
@for (a of ['end', 'start', 'between', 'center']; track a) {
  <ui-shared-button-group [align]="$any(a)">
    <ui-shared-button [label]="a" />
    <ui-shared-button variant="primary" label="Save" />
  </ui-shared-button-group>
}
```

### Divided form footer

```html
<ui-shared-button-group divided>
  <ui-shared-button labelKey="common.cancel" />
  <ui-shared-button variant="primary" labelKey="common.save" />
</ui-shared-button-group>
```

### Stacked

```html
<div style="max-width: 320px">
  <ui-shared-button-group stack>
    <ui-shared-button variant="primary" label="Sign in" />
    <ui-shared-button label="Create an account" />
  </ui-shared-button-group>
</div>
```

### Stack only when narrow

```html
<div style="max-width: 420px">
  <ui-shared-button-group stack="narrow">
    <ui-shared-button label="Back" />
    <ui-shared-button variant="primary" label="Continue" />
  </ui-shared-button-group>
</div>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `align` | `'end' \| 'start' \| 'between' \| 'center'` | `'end'` |  |
| `divided` | `boolean` | `false` |  |

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#button-group`.
