# Nav list

Selector: `<ui-shared-nav-list>`  
Class: `UiSharedNavListComponent`  
Import: `import { UiSharedNavListComponent } from '@borassoft/ui-components/layout';`

## What it does

Vertical shell navigation: a column of `<ui-shared-nav-item>` and `<ui-shared-nav-group>` labels.

## Features

- Items, plain group, collapsible group

### Items, plain group, collapsible group

```html
<div style="max-width: 260px">
  <ui-shared-nav-list>
    <ui-shared-nav-item link="/" icon="home" labelKey="demo.nav.home" exact />
    <ui-shared-nav-group labelKey="demo.nav.admin" />
    <ui-shared-nav-item link="/admin/companies" icon="apartment" labelKey="demo.nav.companies" />
    <ui-shared-nav-group labelKey="demo.nav.lists" icon="list" collapsible storageKey="docs.lists">
      <ui-shared-nav-item link="/lists/countries" icon="public" labelKey="demo.nav.countries" />
      <ui-shared-nav-item link="/lists/regions" icon="map" labelKey="demo.nav.regions" />
    </ui-shared-nav-group>
  </ui-shared-nav-list>
</div>
```

```ts
// the docs page sits at /admin/companies/42, so "Companies" is the active item
```

## API

### Content slots

- `(default)`

Live output of every snippet: `docs/index.html#nav-list`.
