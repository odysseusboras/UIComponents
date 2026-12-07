import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { SelectOption, UI_PERIOD_SPANS, UI_THIS_YEAR, UiPeriodSpan, uiYearlessSpan } from '@borassoft/ui-components';
import { UiSharedSegmentedComponent } from '../segmented/ui-shared-segmented.component';

/**
 * The period of a page of figures, for its header: a year row and a span row (today, this month, year, Q1 to Q4,
 * all time). The page owns `span` and `year`: it starts them with `uiStoredPeriod(prefix)` and turns them into a
 * date range with `uiPeriodRange(span, year)`. Both choices are remembered in the browser under
 * `<storagePrefix>.span` / `<storagePrefix>.year`. The year row is disabled while the span is not tied to a year.
 *
 *   <ui-shared-period-picker storagePrefix="home" [years]="yearsWithData()" [(span)]="span" [(year)]="year" />
 */
@Component({
  selector: 'ui-shared-period-picker',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiSharedSegmentedComponent],
  templateUrl: './ui-shared-period-picker.component.html',
  styleUrl: './ui-shared-period-picker.component.scss',
  host: { class: 'ui-shared-period-picker' },
})
export class UiSharedPeriodPickerComponent {
  /** The choices are remembered under `<prefix>.span` and `<prefix>.year`. */
  storagePrefix = input.required<string>();
  /** Years that have data; the current year is always offered. */
  years = input<number[]>([]);
  span = model.required<UiPeriodSpan>();
  year = model.required<number>();

  protected readonly spanOptions: SelectOption<UiPeriodSpan>[] = UI_PERIOD_SPANS.map(s => ({ value: s, labelKey: 'core.period.' + s }));
  protected yearDisabled = computed(() => uiYearlessSpan(this.span()));
  protected yearOptions = computed<SelectOption<number>[]>(() =>
    [...new Set([UI_THIS_YEAR, ...this.years()])].sort((a, b) => b - a).map(y => ({ value: y, label: String(y) })));
}
