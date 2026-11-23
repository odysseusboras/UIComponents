import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpContext, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { UI_HTTP_SILENT, UI_TRANSLATE } from '@borassoft/ui-components';
import { UiSharedGridComponent } from '../grid/ui-shared-grid.component';

/**
 * How one grid column is exported. `field` defaults to the column's sortField; the header is the column's own label.
 * `labels` turn raw values into the texts the grid shows ("true" → "Yes", "Draft" → "Draft (translated)").
 */
export interface UiExportColumn {
  field?: string;
  format?: 'money' | 'date' | 'dateTime';
  labels?: Record<string, string>;
  /** Text for an empty value. */
  empty?: string;
}
/** Per grid column key, for the columns that need more than their sortField. */
export type UiExportColumns = Record<string, UiExportColumn>;
export type UiExportFileType = 'xlsx' | 'csv';

/** The export failed; `message` is the API's own text (ProblemDetails `title`) when it sent one. */
export class UiExportError extends Error {}

/**
 * Server-side export of a ui-shared-grid: says WHAT the user sees (their columns in their order, the grid's $filter
 * and $orderby) and downloads what the API builds from it over every row. The API answers
 * `GET <url>?$orderby&$filter&columns=[{field,header,format?,labels?,empty?}]&sheet&timeZone&fileType` with the file.
 */
@Injectable({ providedIn: 'root' })
export class UiGridExportService {
  private http = inject(HttpClient);
  private translate = inject(UI_TRANSLATE);

  /** Downloads `<fileName>_<yyyy-mm-dd>.<fileType>`. `defaultSort`: the field the list falls back to when no column is sorted. */
  async export<T>(grid: UiSharedGridComponent<T>, url: string, fileName: string, columns: UiExportColumns = {},
                  fileType: UiExportFileType = 'xlsx', defaultSort?: string): Promise<void> {
    const q = grid.lastQuery();
    const spec = grid.visibleColumns().map(c => {
      const { field = c.sortField(), ...rest } = columns[c.key()] ?? {};
      if (!field) throw new Error(`Grid column "${c.key()}" has no sortField: give it a field in the export columns.`);
      return { field, header: this.translate(c.labelKey()), ...rest };
    });
    const sort = q?.sortField ?? defaultSort;
    const params: Record<string, string> = {
      columns: JSON.stringify(spec),
      sheet: fileName,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      fileType,
    };
    if (sort) params['$orderby'] = `${sort} ${q?.sortDir === 'desc' ? 'desc' : 'asc'}`;
    if (q?.filter) params['$filter'] = q.filter;
    // Encoded by hand: HttpParams leaves "+" as is, which the server reads as a space.
    const query = Object.entries(params).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
    const file = await firstValueFrom(this.http.get(`${url}?${query}`, { responseType: 'blob', context: new HttpContext().set(UI_HTTP_SILENT, true) }))
      .catch(async (e: unknown) => { throw new UiExportError(await serverMessage(e)); });
    download(file, `${fileName}_${new Date().toISOString().slice(0, 10)}.${fileType}`);
  }

  /** Raw value → the grid's text, for every value of an i18n group (`labels('role', ['Admin', …])` → role.Admin). */
  labels(prefix: string, values: readonly string[]): Record<string, string> {
    return Object.fromEntries(values.map(v => [v, this.translate(`${prefix}.${v}`)]));
  }
  yesNo(): Record<string, string> { return { true: this.translate('common.yes'), false: this.translate('common.no') }; }
  /** IsDeleted → active / deleted, as the status of a soft-deletable list. */
  activeDeleted(): Record<string, string> { return { false: this.translate('common.active'), true: this.translate('common.deleted') }; }
}

async function serverMessage(e: unknown): Promise<string> {
  if (!(e instanceof HttpErrorResponse) || !(e.error instanceof Blob)) return '';
  try { return (JSON.parse(await e.error.text()) as { title?: string }).title ?? ''; } catch { return ''; }
}

function download(data: Blob, name: string): void {
  const url = URL.createObjectURL(data);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);  // a detached link loses its file name in some browsers
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
