import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { UI_TRANSLATE } from '@borassoft/ui-components';
import { UiSharedButtonComponent, UiSharedMenuComponent, UiSharedMenuItemComponent } from '@borassoft/ui-components/buttons';
import { UiNotificationService } from '@borassoft/ui-components/feedback';
import { UiSharedGridComponent } from '../grid/ui-shared-grid.component';
import { UiExportColumns, UiExportError, UiExportFileType, UiGridExportService } from './ui-grid-export.service';

/**
 * «Export» (Excel or CSV) of a ui-shared-grid, built by the API over every row of the user's current view:
 *   <ui-shared-grid-export [grid]="grid" url="/api/users/export" fileNameKey="nav.users" defaultSort="DisplayName" [columns]="exportColumns" />
 */
@Component({
  selector: 'ui-shared-grid-export',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiSharedButtonComponent, UiSharedMenuComponent, UiSharedMenuItemComponent],
  templateUrl: './ui-shared-grid-export.component.html',
  styleUrl: './ui-shared-grid-export.component.scss',
  host: { class: 'ui-shared-grid-export' },
})
export class UiSharedGridExportComponent<T> {
  grid = input.required<UiSharedGridComponent<T>>();
  /** The export's GET url, e.g. "/api/users/export". */
  url = input.required<string>();
  /** i18n key of the file (and sheet) name. */
  fileNameKey = input.required<string>();
  /** The columns that need more than their sortField: a format (money, dates) or labels for coded values. */
  columns = input<UiExportColumns>({});
  /** The field the list is sorted by when the user sorted no column. */
  defaultSort = input<string | undefined>(undefined);

  private exporter = inject(UiGridExportService);
  private notify = inject(UiNotificationService);
  private translate = inject(UI_TRANSLATE);
  protected busy = signal(false);

  protected async run(fileType: UiExportFileType): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    try {
      await this.exporter.export(this.grid(), this.url(), this.translate(this.fileNameKey()), this.columns(), fileType, this.defaultSort());
    } catch (e) {
      if (!(e instanceof UiExportError)) console.error(e);
      this.notify.error((e instanceof UiExportError && e.message) || this.translate('export.failed'));
    } finally {
      this.busy.set(false);
    }
  }
}
