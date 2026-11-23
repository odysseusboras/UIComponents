import { ChangeDetectionStrategy, Component, InjectionToken, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ActivatedRouteSnapshot, RouterLink } from '@angular/router';
import { Observable, of } from 'rxjs';
import { UiTranslatePipe } from '@borassoft/ui-components';
import { UiSharedIconComponent } from '@borassoft/ui-components/display';
import { UiSharedPageHeaderComponent } from '../page-header/ui-shared-page-header.component';

/** One card of a menu-group landing page. `feature` hides it while that switch is off; `adminOnly` shows it to admins only. */
export interface UiMenuHubCard {
  link: string;
  icon: string;
  nameKey: string;
  textKey: string;
  feature?: string;
  adminOnly?: boolean;
}

/**
 * Route `data` of a landing page: the cards mirror the shell's nav group; the lede defaults to `<titleKey>.lede`.
 * No `titleKey` = cards only, for a hub that sits inside a page that already has its header (e.g. under tabs).
 */
export interface UiMenuHubData {
  titleKey?: string;
  ledeKey?: string;
  cards: UiMenuHubCard[];
}

/** Whether the signed-in user is an admin of the current context; apps without roles leave it out. */
export const UI_MENU_HUB_IS_ADMIN = new InjectionToken<() => boolean>('UI_MENU_HUB_IS_ADMIN');

/** The feature switches for the hub's route (e.g. read from a route param); cards with a `feature` follow them. */
export const UI_MENU_HUB_FEATURES = new InjectionToken<(route: ActivatedRouteSnapshot) => Observable<Record<string, boolean> | null>>('UI_MENU_HUB_FEATURES');

/**
 * Landing page of a nav group: a page header (when the route gives a title) and one card per menu entry, configured
 * entirely from the route's `data` (`UiMenuHubData`).
 */
@Component({
  selector: 'ui-shared-menu-hub',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, UiTranslatePipe, UiSharedIconComponent, UiSharedPageHeaderComponent],
  templateUrl: './ui-shared-menu-hub.component.html',
  styleUrl: './ui-shared-menu-hub.component.scss',
  host: { class: 'ui-shared-menu-hub' },
})
export class UiSharedMenuHubComponent {
  private route = inject(ActivatedRoute);

  protected data = this.route.snapshot.data as UiMenuHubData;
  protected ledeKey = this.data.ledeKey ?? `${this.data.titleKey}.lede`;

  private features = inject(UI_MENU_HUB_FEATURES, { optional: true });
  private switches = toSignal(this.features ? this.features(this.route.snapshot) : of(null), { initialValue: null });
  private isAdmin = inject(UI_MENU_HUB_IS_ADMIN, { optional: true });

  protected cards = computed(() => this.data.cards.filter(c =>
    (!c.feature || (this.switches()?.[c.feature] ?? true)) && (!c.adminOnly || (this.isAdmin?.() ?? true))));
}
