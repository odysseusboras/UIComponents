import { InjectionToken, Pipe, PipeTransform, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { EMPTY, Observable } from 'rxjs';

/** English fallback for every key the library renders; used when the app provides no translator. */
export const UI_DEFAULT_TEXTS: Readonly<Record<string, string>> = {
  'core.grid.loading': 'Loading…',
  'core.color.none': 'No own colour',
  'core.grid.empty': 'No items to display.',
  'core.grid.rowActions': 'Row actions',
  'core.grid.detail': 'Details',
  'core.grid.settings': 'Grid settings',
  'core.grid.resetLayout': 'Reset to default',
  'core.grid.pagerTop': 'Pagination above the table',
  'core.grid.columns': 'Columns',
  'core.grid.selected': 'selected',
  'core.grid.clearSelection': 'Clear',
  'core.grid.filters': 'Filters',
  'core.grid.filter.search': 'Search',
  'core.grid.filter.clear': 'Clear',
  'core.grid.filter.advanced': 'Advanced search',
  'core.select.search': 'Search…',
  'core.carousel.image': 'Image',
  'core.carousel.previous': 'Previous image',
  'core.carousel.next': 'Next image',
  'common.filter.active': 'Active',
  'common.filter.deleted': 'Deleted',
  'common.filter.all': 'All',
  'pager.first': 'First page',
  'pager.prev': 'Previous page',
  'pager.next': 'Next page',
  'pager.last': 'Last page',
  'pager.pageSize': 'Per page',
  'pager.of': 'of',
  'pager.label': 'Pagination',
  'common.none': '-',
  'wizard.steps': 'Steps',
  'wizard.back': 'Back',
  'wizard.next': 'Next',
  'wizard.finish': 'Finish',
  'tour.skip': 'Skip tour',
  'common.inactive': 'Inactive',
  'common.inactiveHint': 'This value is no longer offered; the record keeps it.',
  'common.back': 'Back',
  'common.close': 'Close',
  'common.expand': 'Expand',
  'common.collapse': 'Collapse',
  'common.yes': 'Yes',
  'common.no': 'No',
  'common.ok': 'OK',
  'common.loading': 'Loading…',
  'sidePanel.show': 'Show side panel',
  'sidePanel.hide': 'Hide side panel',
  'sidePanel.resize': 'Resize side panel',
  'htmlEditor.source': 'Source',
  'htmlEditor.preview': 'Preview',
  'form.password.show': 'Show password',
  'form.password.hide': 'Hide password',
  'form.password.strength.weak': 'Weak',
  'form.password.strength.medium': 'Medium',
  'form.password.strength.strong': 'Strong',
  'form.errors.required': 'This field is required.',
  'form.errors.email': 'Enter a valid email address.',
  'form.errors.minlength': 'Too short.',
  'form.errors.maxlength': 'Too long.',
  'form.errors.pattern': 'Invalid format.',
  'form.errors.passwordWeak': 'Use at least 12 characters with lowercase and uppercase letters, a digit and a symbol.',
  'form.errors.passwordMismatch': 'The passwords do not match.',
  'form.errors.min': 'Value is too small.',
  'form.errors.max': 'Value is too large.',
  'form.errors.matDatepickerParse': 'Enter a valid date.',
  'form.errors.matDatepickerMin': 'Date is too early.',
  'form.errors.matDatepickerMax': 'Date is too late.',
  'common.euro': '€',
  'serverDown.title': 'We cannot reach the server',
  'serverDown.message': 'The service is not answering right now. We will try again on our own; you can also try now.',
  'serverDown.checking': 'Checking…',
  'serverDown.retryIn': 'Next try in {seconds} s',
  'serverDown.retryNow': 'Try now',
  'common.active': 'Active',
  'common.deleted': 'Deleted',
  'common.delete': 'Delete',
  'common.restore': 'Restore',
  'common.bulk.deleteTitle': 'Delete selected',
  'common.bulk.deleteConfirm': '{n} records will be deleted. They can be restored later. Continue?',
  'common.bulk.deletedOk': '{n} records deleted.',
  'common.bulk.restoredOk': '{n} records restored.',
  'core.period.label': 'Period',
  'core.period.yearLabel': 'Year',
  'core.period.today': 'Today',
  'core.period.month': 'This month',
  'core.period.year': 'Year',
  'core.period.q1': 'Q1',
  'core.period.q2': 'Q2',
  'core.period.q3': 'Q3',
  'core.period.q4': 'Q4',
  'core.period.all': 'All time',
  'export.button': 'Export',
  'export.running': 'Exporting…',
  'export.excel': 'Excel (.xlsx)',
  'export.csv': 'CSV (.csv)',
  'export.failed': 'The export failed.',
};

/**
 * Key -> text resolver. Apps plug their own i18n in:
 * `{ provide: UI_TRANSLATE, useFactory: () => { const i = inject(I18nService); return (k: string) => i.t(k); } }`
 * If the resolver reads a signal (active locale), labels update on locale change (the pipe is impure).
 */
export const UI_TRANSLATE = new InjectionToken<(key: string) => string>('UI_TRANSLATE', {
  providedIn: 'root',
  factory: () => (key: string) => UI_DEFAULT_TEXTS[key] ?? key,
});

export interface UiRefreshSignal {
  /** Matched against each grid's [refreshKey]. */
  grid: string;
}

/** Stream of "reload grid X" signals (e.g. from SignalR). Defaults to none. */
export const UI_REFRESH = new InjectionToken<Observable<UiRefreshSignal>>('UI_REFRESH', {
  providedIn: 'root',
  factory: () => EMPTY,
});

/**
 * Active locale for date formatting (`<ui-shared-display-date>`). A host returns its
 * locale signal's value so the display re-evaluates on language change:
 * `{ provide: UI_LOCALE, useFactory: () => { const i = inject(I18nService); return () => i.locale(); } }`
 */
export const UI_LOCALE = new InjectionToken<() => string>('UI_LOCALE', {
  providedIn: 'root',
  factory: () => () => 'en-US',
});

/** The one Angular date format `<ui-shared-display-date>` renders with. */
export const UI_DATE_FORMAT = new InjectionToken<string>('UI_DATE_FORMAT', {
  providedIn: 'root',
  factory: () => 'dd/MM/yyyy, HH:mm',
});

/**
 * The one month label: `<ui-shared-display-date mode="month">` and any period heading.
 * A month is a PERIOD, not a point in time, so it is the one thing beside a timestamp this
 * library renders from a date; `UI_DATE_FORMAT` stays the only way to show the date itself.
 */
export const UI_MONTH_FORMAT = new InjectionToken<string>('UI_MONTH_FORMAT', {
  providedIn: 'root',
  factory: () => 'LLLL yyyy',
});

/** The bare month NAME, for a period cell or a picker that carries its year elsewhere. */
export const UI_MONTH_NAME_FORMAT = new InjectionToken<string>('UI_MONTH_NAME_FORMAT', {
  providedIn: 'root',
  factory: () => 'LLLL',
});

/** The SHORT month name, for a chart axis, where the full one does not fit. */
export const UI_MONTH_SHORT_FORMAT = new InjectionToken<string>('UI_MONTH_SHORT_FORMAT', {
  providedIn: 'root',
  factory: () => 'LLL',
});

/**
 * Formats a date the way this library does, for the places a COMPONENT cannot go: a chart axis
 * label, a tooltip string, an export cell. Same code path as `<ui-shared-display-date>`, so a
 * string built here and a date rendered there can never drift apart. Null when the value cannot
 * be parsed, so the caller decides what an empty cell looks like.
 *
 * Prefer the component in a template; reach for this only from TypeScript that must produce text.
 */
export function uiFormatDate(
  value: Date | string | number | null | undefined, locale: string, format: string): string | null {
  if (value === null || value === undefined || value === '') return null;
  // DatePipe throws on text it cannot parse; a bad value is empty, never a broken page.
  try { return new DatePipe(locale).transform(value, format); } catch { return null; }
}

@Pipe({ name: 'uiTranslate', standalone: true, pure: false })
export class UiTranslatePipe implements PipeTransform {
  private translate = inject(UI_TRANSLATE);
  transform(key: string): string {
    return this.translate(key);
  }
}
