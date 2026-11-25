import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UiSharedButtonContentComponent } from '@borassoft/ui-components/buttons';

/**
 * One entry of <ui-shared-nav-list>: icon + label. With a `link` it is a route, highlighted while active. Without
 * one it is an action the host handles on `(click)` (sign out); `danger` paints it red.
 */
@Component({
  selector: 'ui-shared-nav-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, UiSharedButtonContentComponent],
  templateUrl: './ui-shared-nav-item.component.html',
  styleUrl: './ui-shared-nav-item.component.scss',
})
export class UiSharedNavItemComponent {
  link = input<string | any[] | null>(null);
  icon = input<string>('');
  labelKey = input.required<string>();
  /** Highlight only on an exact route match (for the index route). */
  exact = input(false, { transform: booleanAttribute });
  danger = input(false, { transform: booleanAttribute });
}
