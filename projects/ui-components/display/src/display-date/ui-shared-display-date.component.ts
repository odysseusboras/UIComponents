import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { UI_DATE_FORMAT, UI_LOCALE, UI_MONTH_FORMAT, uiFormatDate } from '@borassoft/ui-components';

/**
 * `datetime` is the one format for a point in time. `month` renders the PERIOD a date falls in
 * ("November 2026"), for a period heading. `date` is kept for call-site compatibility only and
 * still renders `datetime`: there is deliberately no date-without-time format.
 */
export type DisplayDateMode = 'datetime' | 'date' | 'month';

/**
 * Single source of truth for rendering ANY date.
 *
 *   <ui-shared-display-date [value]="row.dateCreated" />
 *   <ui-shared-display-date [value]="row.dateCreated" empty="never" />
 *   <ui-shared-display-date [value]="month" mode="month" />
 *
 * ONE format app-wide for a point in time, from `UI_DATE_FORMAT` (default
 * `dd/MM/yyyy, HH:mm`), rendered in the locale `UI_LOCALE` returns. `mode="month"`
 * renders the period instead, from `UI_MONTH_FORMAT` (default `LLLL yyyy`); a month
 * is a period, not a timestamp, which is why it is the one other thing this component
 * renders. `mode="date"` is accepted and still renders the full timestamp: there is
 * deliberately no date-without-time format. Because the locale is read inside a
 * computed, a host whose `UI_LOCALE` reads a signal gets a re-render on language change.
 *
 * Where a component cannot go (a chart axis label, an export cell), use `uiFormatDate`
 * from the primary entry: it is the same code path, so text and markup cannot drift.
 */
@Component({
  selector: 'ui-shared-display-date',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-shared-display-date.component.html',
  styleUrl: './ui-shared-display-date.component.scss',
})
export class UiSharedDisplayDateComponent {
  /** The date to render. Accepts ISO-8601 strings (the wire format), Date, number, null, undefined. */
  value = input<Date | string | number | null | undefined>(null);

  /** `month` renders the period ("November 2026"); `date` is legacy and renders the timestamp. */
  mode = input<DisplayDateMode>('datetime');

  /** What to render when the value is null/empty. Defaults to a plain hyphen. */
  empty = input<string>('-');

  private locale = inject(UI_LOCALE);
  private format = inject(UI_DATE_FORMAT);
  private monthFormat = inject(UI_MONTH_FORMAT);

  /** NULL when the value can't be rendered: the template branches to the [empty] rendering. */
  protected formatted = computed<string | null>(() =>
    uiFormatDate(this.value(), this.locale(), this.mode() === 'month' ? this.monthFormat : this.format));
}
