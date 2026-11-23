import { Pipe, PipeTransform, inject } from '@angular/core';
import { UI_TRANSLATE } from '../i18n';

/**
 * One choice for every option-based input (select, radio group,
 * segmented). Give an already translated `label`, or a `labelKey` resolved
 * through UI_TRANSLATE.
 */
export interface SelectOption<T = string> {
  value: T;
  label?: string;
  labelKey?: string;
  /** A second, muted line under the label in the open list (already translated); never shown in the closed field. Searched too. */
  description?: string;
  /**
   * A soft-deleted record: never offered in a dropdown, but when it is the current
   * value it stays visible, struck through and marked (old data keeps its value).
   */
  inactive?: boolean;
}

/** Case- and accent-insensitive form for matching typed text: «γαλλια» finds «Γαλλία», «τμημα» finds «Τμήμα». */
export function foldText(s: string): string {
  return s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ς/g, 'σ');
}

/** The text an option shows. */
export function optionText(o: SelectOption<unknown>, translate: (key: string) => string): string {
  return o.labelKey ? translate(o.labelKey) : o.label ?? String(o.value ?? '');
}

/** `{{ option | uiOptionText }}` — impure so labels follow a locale change, like `uiTranslate`. */
@Pipe({ name: 'uiOptionText', standalone: true, pure: false })
export class UiOptionTextPipe implements PipeTransform {
  private translate = inject(UI_TRANSLATE);
  transform(option: SelectOption<unknown>): string {
    return optionText(option, this.translate);
  }
}
