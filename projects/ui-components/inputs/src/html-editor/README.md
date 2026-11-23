# HTML editor

Selector: `<ui-shared-html-editor>`  
Class: `UiSharedHtmlEditorComponent`  
Import: `import { UiSharedHtmlEditorComponent } from '@borassoft/ui-components/inputs';`

## What it does

Tiny HTML editor with a Source / Preview toggle.

- SOURCE : textarea holding the raw HTML markup.
- PREVIEW : the same markup rendered via `bypassSecurityTrustHtml` - meant for trusted (admin-authored) content only.

Implements `ControlValueAccessor` so it slots straight into a reactive form (`formControlName="bodyEn"`). The current mode is component-local; the bound form value is always the raw HTML string.

## Features

- Source / preview, reactive forms

### Source / preview, reactive forms

```html
<form [formGroup]="form">
  <ui-shared-html-editor formControlName="body" rows="6" labelKey="demo.body" placeholder="<p>…</p>" />
</form>
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `rows` | `number` | `16` | Visible row count for the source textarea. |
| `placeholder` | `string` | `''` | Optional placeholder shown in the source textarea when empty. |
| `labelKey` | `string` | `''` | Visible label above the editor, tied to the source textarea. |

### Methods

| Name | Signature | Description |
|---|---|---|
| `writeValue` | `writeValue(v: string \| null): void` |  |
| `registerOnChange` | `registerOnChange(fn: (v: string) => void): void` |  |
| `registerOnTouched` | `registerOnTouched(fn: () => void): void` |  |
| `setDisabledState` | `setDisabledState(isDisabled: boolean): void` |  |

Live output of every snippet: `docs/index.html#html-editor`.
