# Wizard

Selector: `<ui-shared-wizard>`  
Class: `UiSharedWizardComponent`  
Import: `import { UiSharedWizardComponent } from '@borassoft/ui-components/layout';`

## What it does

A multi-step form frame: a numbered step strip on top, the current step's content in the middle, Back / Next (or Finish) on the bottom. The host owns the state: it says which step is active, which steps are done and whether Next is allowed; it navigates on `back` / `next` (or through each step's `link`). Extra footer buttons ("Save draft") go in `[slot=actions]`.

## Features

- Host-driven steps

### Host-driven steps

```html
<ui-shared-wizard [steps]="steps" [active]="step()" [done]="done()" [canNext]="form.controls.name.valid"
                  finishKey="demo.submit" (back)="go(-1)" (next)="go(1)" (finish)="log('finish')">
  @switch (step()) {
    @case ('details') { <ui-shared-text-input [control]="form.controls.name" labelKey="demo.name" /> }
    @case ('people') { <ui-shared-multi-select [control]="form.controls.regions" labelKey="demo.regions" [options]="regions" /> }
    @case ('review') { <p>{{ form.controls.name.value }}: {{ form.controls.regions.value.join(', ') }}</p> }
  }
  <ui-shared-button slot="actions" label="Save draft" (click)="log('draft')" />
</ui-shared-wizard>
<p class="docs-out">{{ last() }}</p>
```

```ts
steps: WizardStep[] = [{ key: 'details', labelKey: … }, { key: 'people', … }, { key: 'review', … }];
step = signal('details');  done = signal<string[]>([]);
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `steps` (required) | `WizardStep[]` |  |  |
| `active` (required) | `string` |  | Key of the active step. |
| `done` | `string[]` | `[]` | Keys of the steps already completed (clickable in the strip). |
| `canNext` | `boolean` | `true` |  |
| `canFinish` | `boolean` | `true` |  |
| `busy` | `boolean` | `false` |  |
| `backKey` | `string` | `'wizard.back'` |  |
| `nextKey` | `string` | `'wizard.next'` |  |
| `finishKey` | `string` | `'wizard.finish'` |  |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `back` | `void` |  |
| `next` | `void` |  |
| `finish` | `void` |  |

### Methods

| Name | Signature | Description |
|---|---|---|
| `activeIndex` | `activeIndex()  (signal)` |  |
| `isLast` | `isLast()  (signal)` |  |

### Content slots

- `(default)`
- `[slot=actions]`

Live output of every snippet: `docs/index.html#wizard`.
