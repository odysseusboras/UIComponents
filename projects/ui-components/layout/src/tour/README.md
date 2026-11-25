# Tour

Selector: `<ui-shared-tour>`  
Class: `UiSharedTourComponent`  
Import: `import { UiSharedTourComponent } from '@borassoft/ui-components/layout';`

## What it does

A guided tour of the page: the rest of the screen dims, one element is lit and a card next to it says what it is, with Skip, Back and Next. The host owns the steps and when the tour opens; a step whose target is not on the page (hidden by a role or a plan, a collapsed menu) is left out, so one list serves every user. Escape or Skip closes it at any step. Mount it once, in the shell.

## Features

- Lit element, card with Skip / Back / Next; a step whose target is missing is left out

### Lit element, card with Skip / Back / Next; a step whose target is missing is left out

```html
<ui-shared-button variant="primary" icon="tour" label="Start the tour" (click)="tourOpen.set(true)" />
<ui-shared-tour [steps]="tourSteps" [(open)]="tourOpen" />
```

```ts
tourOpen = signal(false);
tourSteps: UiTourStep[] = [
  { titleKey: 'demo.tour.welcome', textKey: 'demo.tour.welcomeText' },              // no target: centred
  { target: '#docs-nav', titleKey: 'demo.tour.menu', textKey: 'demo.tour.menuText' },
  { target: '#not-on-this-page', titleKey: 'demo.tour.menu', textKey: 'demo.tour.menuText' },  // skipped
  { target: '#docs-search', titleKey: 'demo.tour.search', textKey: 'demo.tour.searchText' },
];
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `steps` (required) | `UiTourStep[]` |  |  |
| `skipKey` | `string` | `'tour.skip'` |  |
| `backKey` | `string` | `'wizard.back'` |  |
| `nextKey` | `string` | `'wizard.next'` |  |
| `finishKey` | `string` | `'wizard.finish'` |  |

Live output of every snippet: `docs/index.html#tour`.
