# Password field

Selector: `<ui-shared-password-field>`  
Class: `UiSharedPasswordFieldComponent`  
Import: `import { UiSharedPasswordFieldComponent } from '@borassoft/ui-components/inputs';`

## What it does

The single password / secret-credential input used app-wide: masked by default, with a trailing eye toggle that reveals the value until toggled back. Takes the FormControl directly via [control] so the wrapped mat-form-field surfaces validation errors through the shared firstError helper without a CVA indirection. `strength` adds a weak / medium / strong meter under the field (for a field where the user picks a new password).

## Features

- Masked with reveal toggle
- Strength meter and validators
- Matching fields

### Masked with reveal toggle

```html
<ui-shared-password-field [control]="form.controls.password" labelKey="demo.password" autocomplete="current-password" />
```

### Strength meter and validators

```html
<ui-shared-password-field [control]="form.controls.newPassword" labelKey="demo.newPassword" autocomplete="new-password" [strength]="true" />
```

```ts
newPassword = new FormControl('', { validators: [Validators.required, strongPassword] });
```

### Matching fields

```html
<ui-shared-password-field [control]="passwords.controls.newPassword" labelKey="demo.newPassword" />
<ui-shared-password-field [control]="passwords.controls.confirmPassword" labelKey="demo.confirmPassword" />
```

```ts
passwords = new FormGroup({ newPassword, confirmPassword }, { validators: matchingFields('newPassword', 'confirmPassword') });
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `control` (required) | `FormControl<string>` |  |  |
| `labelKey` (required) | `string` |  |  |
| `autocomplete` | `string` | `'off'` |  |
| `hintKey` | `string` | `''` |  |
| `hintText` | `string` | `''` |  |
| `maxlength` | `number \| null` | `null` |  |
| `subscriptSizing` | `'fixed' \| 'dynamic'` | `'dynamic'` |  |
| `strength` | `boolean` | `false` |  |

Live output of every snippet: `docs/index.html#password-field`.
