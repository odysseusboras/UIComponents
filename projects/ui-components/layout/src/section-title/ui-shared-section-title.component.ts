import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { UiTranslatePipe } from '@borassoft/ui-components';

/**
 * The title of a group of fields or rows inside a panel ("Identity", "Tax details", "Prices"): small caps over a
 * hairline, with room above and below. `labelKey` goes through `uiTranslate`; `label` is a text already translated.
 */
@Component({
  selector: 'ui-shared-section-title',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiTranslatePipe],
  templateUrl: './ui-shared-section-title.component.html',
  styleUrl: './ui-shared-section-title.component.scss',
  host: { class: 'ui-shared-section-title' },
})
export class UiSharedSectionTitleComponent {
  labelKey = input('');
  label = input('');
}
