# Avatar

Selector: `<ui-shared-avatar>`  
Class: `UiSharedAvatarComponent`  
Import: `import { UiSharedAvatarComponent } from '@borassoft/ui-components/display';`

## What it does

Initials disc for a person: `<ui-shared-avatar [name]="user.name" />`. Up to two initials, from the first two words.

## Features

- Initials, two sizes

### Initials, two sizes

```html
<ui-shared-avatar name="Odysseas Boras" />
<ui-shared-avatar name="maria papadopoulou" />
<ui-shared-avatar name="Nikos" />
<ui-shared-avatar name="Eleni Dimitriou" size="lg" />
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `name` (required) | `string` |  |  |
| `size` | `'md' \| 'lg'` | `'md'` |  |

Live output of every snippet: `docs/index.html#avatar`.
