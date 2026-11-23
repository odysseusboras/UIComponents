# Pipes and helpers

Import from `@borassoft/ui-components`.

## Features

- uiTranslate and uiMoney
- firstError and passwordStrength
- SelectOption text

### uiTranslate and uiMoney

```html
<p>{{ 'common.save' | uiTranslate }} · {{ 'demo.unknownKey' | uiTranslate }}</p>
<p>{{ 1234.5 | uiMoney }} · {{ 1234.5 | uiMoney:'USD' }} · {{ 1234.5 | uiMoney:null }}</p>
```

```ts
// app.config.ts: labels through the app's own i18n (defaults: UI_DEFAULT_TEXTS, else the key)
{ provide: UI_TRANSLATE, useFactory: () => { const i18n = inject(I18nService); return (k: string) => i18n.t(k); } }
```

### firstError and passwordStrength

```html
<p>firstError(touchedName) = {{ firstError(touchedName) }} → {{ firstError(touchedName)! | uiTranslate }}</p>
@for (p of ['abc', 'Summer2026x', 'C1imb!ng-Kalymnos']; track p) {
  <p>passwordStrength('{{ p }}') = {{ passwordStrength(p) }}</p>
}
```

### SelectOption text

```html
@for (o of plans; track o.value) { <p>{{ o | uiOptionText }}</p> }
```

Live output of every snippet: `docs/index.html#pipes`.
