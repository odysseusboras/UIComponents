# Menu hub

Selector: `<ui-shared-menu-hub>`  
Class: `UiSharedMenuHubComponent`  
Import: `import { UiSharedMenuHubComponent } from '@borassoft/ui-components/layout';`

## What it does

Landing page of a nav group: a page header (when the route gives a title) and one card per menu entry, configured entirely from the route's `data` (`UiMenuHubData`).

## Features

- Landing cards from route data

### Landing cards from route data

```html
<ui-shared-menu-hub />
```

```ts
{ path: 'lists', component: UiSharedMenuHubComponent, data: {
  titleKey: 'demo.nav.lists',
  cards: [
    { link: '/lists/countries', icon: 'public', nameKey: 'demo.nav.countries', textKey: 'demo.countriesText' },
    { link: '/lists/regions', icon: 'map', nameKey: 'demo.nav.regions', textKey: 'demo.regionsText' },
    { link: '/lists/roles', icon: 'shield', nameKey: 'demo.nav.roles', textKey: 'demo.rolesText', adminOnly: true },
  ] } satisfies UiMenuHubData }
providers: [{ provide: UI_MENU_HUB_IS_ADMIN, useValue: () => false }]   // hides adminOnly cards
```

Live output of every snippet: `docs/index.html#menu-hub`.
