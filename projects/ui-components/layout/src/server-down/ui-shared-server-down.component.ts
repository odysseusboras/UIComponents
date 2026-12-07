import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { interval } from 'rxjs';
import { UI_TRANSLATE, UiTranslatePipe } from '@borassoft/ui-components';
import { UiSharedButtonComponent } from '@borassoft/ui-components/buttons';
import { UiSharedIconComponent } from '@borassoft/ui-components/display';
import { UiSharedSpinnerComponent } from '@borassoft/ui-components/feedback';
import { UiHealthService } from './ui-health';

const RETRY_EVERY_SECONDS = 30;

/** The page `withUiHealthGuard` opens while the backend is unreachable: retries every 30 s (or on demand), then loads the wanted route afresh (a full page load, so the app's start-up runs against the live server). */
@Component({
  selector: 'ui-shared-server-down',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiTranslatePipe, UiSharedSpinnerComponent, UiSharedIconComponent, UiSharedButtonComponent],
  templateUrl: './ui-shared-server-down.component.html',
  styleUrl: './ui-shared-server-down.component.scss',
  host: { class: 'ui-shared-server-down' },
})
export class UiSharedServerDownComponent {
  private health = inject(UiHealthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private translate = inject(UI_TRANSLATE);

  protected secondsLeft = signal(RETRY_EVERY_SECONDS);
  protected checking = signal(false);
  /** 0-100, how far through the 30 s window we are (drives the countdown ring). */
  protected progress = computed(() => Math.round((1 - this.secondsLeft() / RETRY_EVERY_SECONDS) * 100));
  protected retryIn = computed(() => this.translate('serverDown.retryIn').replace('{seconds}', String(this.secondsLeft())));

  constructor() {
    interval(1000).pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe(() => {
      if (this.checking()) return;
      const next = this.secondsLeft() - 1;
      if (next <= 0) this.retry();
      else this.secondsLeft.set(next);
    });
  }

  protected retry(): void {
    if (this.checking()) return;
    this.checking.set(true);
    this.health.check().subscribe(ok => {
      this.checking.set(false);
      this.secondsLeft.set(RETRY_EVERY_SECONDS);
      if (ok) void this.router.navigateByUrl(this.route.snapshot.queryParamMap.get('returnUrl') || '/');
    });
  }
}
