import { AbstractControl, ValidationErrors, Validators } from '@angular/forms';

/** Comma / semicolon-separated e-mails, each one valid; blank passes. Reports `email` so the inputs show `form.errors.email`. */
export function emailListValidator(control: AbstractControl<string | null>): ValidationErrors | null {
  const parts = (control.value ?? '').split(/[,;]/).map(s => s.trim()).filter(Boolean);
  return parts.every(p => Validators.email({ value: p } as AbstractControl) === null) ? null : { email: true };
}
