import { DecimalPipe } from '@angular/common';
import { LOCALE_ID, Pipe, PipeTransform, inject } from '@angular/core';
import { UI_TRANSLATE } from './i18n';

/**
 * An amount with two decimals and its currency: `{{ total | uiMoney }}` ends in the default currency
 * (`common.euro` through `UI_TRANSLATE`), `{{ total | uiMoney:code }}` in the given one, `:null` in none.
 */
@Pipe({ name: 'uiMoney', standalone: true, pure: false })
export class UiMoneyPipe implements PipeTransform {
  private translate = inject(UI_TRANSLATE);
  private decimal = new DecimalPipe(inject(LOCALE_ID));

  transform(value: number | string | null | undefined, currency?: string | null): string {
    const amount = this.decimal.transform(value, '1.2-2') ?? '';
    const unit = currency === undefined ? this.translate('common.euro') : (currency ?? '');
    return [amount, unit].filter(Boolean).join(' ');
  }
}
