import { storedChoice } from './storage';

/** The periods `<ui-shared-period-picker>` offers: today, this month, a whole year, one of its quarters, or all time. */
export type UiPeriodSpan = 'today' | 'month' | 'year' | 'q1' | 'q2' | 'q3' | 'q4' | 'all';

export const UI_PERIOD_SPANS: readonly UiPeriodSpan[] = ['today', 'month', 'year', 'q1', 'q2', 'q3', 'q4', 'all'];
export const UI_THIS_YEAR = new Date().getFullYear();
/** Years a remembered choice may hold: 2000 to next year. */
const STORABLE_YEARS = Array.from({ length: UI_THIS_YEAR - 1998 }, (_, i) => 2000 + i);

/** The choice a period picker remembered under `<prefix>.span` / `<prefix>.year`, or this year. */
export function uiStoredPeriod(prefix: string): { span: UiPeriodSpan; year: number } {
  return { span: storedChoice(`${prefix}.span`, UI_PERIOD_SPANS) ?? 'year', year: storedChoice(`${prefix}.year`, STORABLE_YEARS) ?? UI_THIS_YEAR };
}

/** Today, this month and all time are not tied to the picked year. */
export function uiYearlessSpan(span: UiPeriodSpan): boolean {
  return span === 'all' || span === 'today' || span === 'month';
}

/**
 * The picked period as ISO instants of the browser's local midnight, the end inclusive at 23:59:59.999, so a
 * record stamped at local midnight stays on its own day. `all` is unbounded (an empty object).
 */
export function uiPeriodRange(span: UiPeriodSpan, year: number): { from?: string; to?: string } {
  if (span === 'all') return {};
  const now = new Date();
  let start: Date;
  let end: Date;
  if (span === 'today') {
    start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  } else if (span === 'month') {
    start = new Date(now.getFullYear(), now.getMonth(), 1);
    end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  } else {
    const startMonth = span === 'year' ? 0 : (Number(span[1]) - 1) * 3;
    start = new Date(year, startMonth, 1);
    end = new Date(year, span === 'year' ? 12 : startMonth + 3, 1);
  }
  return { from: start.toISOString(), to: new Date(end.getTime() - 1).toISOString() };
}
