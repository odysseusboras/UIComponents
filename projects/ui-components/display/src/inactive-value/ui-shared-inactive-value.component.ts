import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { UiTranslatePipe } from '@borassoft/ui-components';

/**
 * A stored reference to a lookup / organisation row, marked when that row has since been
 * soft-deleted: the label is struck through and a small "inactive" mark follows it. Use it in
 * grids and read-only views wherever old data may point to a value that is no longer offered.
 *
 *   <ui-shared-inactive-value [label]="a.regionName" [inactive]="a.regionIsDeleted" />
 */
@Component({
  selector: 'ui-shared-inactive-value',
  standalone: true,
  imports: [MatTooltipModule, UiTranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-shared-inactive-value.component.html',
  styleUrl: './ui-shared-inactive-value.component.scss',
})
export class UiSharedInactiveValueComponent {
  label = input<string | null | undefined>('');
  inactive = input(false, { transform: booleanAttribute });
}
