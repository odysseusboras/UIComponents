import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { Observable } from 'rxjs';
import { UI_TRANSLATE } from '@borassoft/ui-components';
import { UiSharedButtonComponent } from '@borassoft/ui-components/buttons';
import { UiConfirmService, UiNotificationService } from '@borassoft/ui-components/feedback';

/**
 * The Delete / Restore buttons of a soft-deletable grid's bulk bar. Delete acts on the selected rows that are not
 * deleted (after a confirm), restore on the deleted ones; each button shows only when there is something for it.
 *   <ng-template #bulkActions let-rows>
 *     <ui-shared-bulk-delete-restore [rows]="rows" [deleteMany]="deleteMany" [restoreMany]="restoreMany" (done)="reload()" />
 *   </ng-template>
 */
@Component({
  selector: 'ui-shared-bulk-delete-restore',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiSharedButtonComponent],
  templateUrl: './ui-shared-bulk-delete-restore.component.html',
  styleUrl: './ui-shared-bulk-delete-restore.component.scss',
  host: { class: 'ui-shared-bulk-delete-restore' },
})
export class UiSharedBulkDeleteRestoreComponent {
  rows = input.required<readonly { id: string; isDeleted: boolean }[]>();
  deleteMany = input.required<(ids: string[]) => Observable<unknown>>();
  restoreMany = input.required<(ids: string[]) => Observable<unknown>>();
  done = output<void>();

  private confirm = inject(UiConfirmService);
  private notify = inject(UiNotificationService);
  private translate = inject(UI_TRANSLATE);

  protected toDelete = computed(() => this.rows().filter(r => !r.isDeleted).map(r => r.id));
  protected toRestore = computed(() => this.rows().filter(r => r.isDeleted).map(r => r.id));

  /** A text with its {n} filled in. */
  private text(key: string, n: number): string { return this.translate(key).replace('{n}', String(n)); }
  /** A button's label with its row count: "Restore (3)". */
  protected label(key: string, n: number): string { return `${this.translate(key)} (${n})`; }

  protected remove(): void {
    const ids = this.toDelete();
    this.confirm.confirm({ titleKey: 'common.bulk.deleteTitle', messageText: this.text('common.bulk.deleteConfirm', ids.length), confirmKey: 'common.delete', variant: 'warn' })
      .subscribe(() => this.deleteMany()(ids).subscribe(() => { this.notify.warn(this.text('common.bulk.deletedOk', ids.length)); this.done.emit(); }));
  }

  protected restore(): void {
    const ids = this.toRestore();
    this.restoreMany()(ids).subscribe(() => { this.notify.info(this.text('common.bulk.restoredOk', ids.length)); this.done.emit(); });
  }
}
