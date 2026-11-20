import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, booleanAttribute, computed, inject, input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { UI_TRANSLATE, UiTranslatePipe } from '@borassoft/ui-components';

export type UiHintTone = 'muted' | 'danger' | 'warning';

/**
 * The one explanation: an "i" icon with the text.
 *  - `iconOnly`: just the icon, the text as its hover tooltip - the form inputs put it at the end of the
 *    field (`matSuffix`) and the checkbox / toggle / radio group / segmented after their label;
 *  - otherwise the icon and the text on one line, cut with an ellipsis when it is longer than its box
 *    and shown whole on hover (`clamp`, the default for a lede); an error (`tone="danger"`) wraps instead.
 *
 *   <ui-shared-hint textKey="settings.logo.hint" />
 *   <ui-shared-hint iconOnly [text]="hint" />
 */
@Component({
  selector: 'ui-shared-hint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, MatTooltipModule, UiTranslatePipe],
  templateUrl: './ui-shared-hint.component.html',
  styleUrl: './ui-shared-hint.component.scss',
  host: {
    '[class]': 'hostClass()',
    '[attr.aria-label]': 'iconOnly() ? resolved() : null',
    '(click)': 'onClick($event)',
    '(mouseenter)': 'measure()',
  },
})
export class UiSharedHintComponent {
  private translate = inject(UI_TRANSLATE);

  textKey = input<string>('');
  text = input<string>('');
  tone = input<UiHintTone>('muted');
  iconOnly = input(false, { transform: booleanAttribute });
  /** One line with an ellipsis, the whole text on hover (off for an error, which must stay readable). */
  clamp = input(true, { transform: booleanAttribute });

  protected resolved = computed(() => this.textKey() ? this.translate(this.textKey()) : this.text());
  protected icon = computed(() => (this.tone() === 'muted' ? 'info' : 'error'));
  protected clamped = computed(() => this.clamp() && this.tone() === 'muted');
  protected hostClass = computed(() =>
    `ui-shared-hint ui-shared-hint--${this.tone()}${this.iconOnly() ? ' ui-shared-hint--icon' : ''}${this.clamped() ? ' ui-shared-hint--clamp' : ''}`);

  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  /**
   * The tooltip of a clamped hint: its whole text, read from the DOM so projected content
   * (<ui-shared-hint>{{ 'key' | translate }}</ui-shared-hint>) works too, and only while the line is
   * actually cut. Measured after the first render and on every resize (a drawer opening, a window
   * narrowing), so it is ready BEFORE the pointer arrives: measuring on mouseenter alone set it too late,
   * the tooltip had already decided it was disabled and the first hover showed nothing.
   */
  protected tip = signal('');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.measure();
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(() => this.measure());
      observer.observe(this.host.nativeElement);
      const span = this.host.nativeElement.querySelector('.ui-shared-hint__text');
      if (span) observer.observe(span);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected measure(): void {
    if (!this.clamped()) { this.tip.set(''); return; }
    const span = this.host.nativeElement.querySelector<HTMLElement>('.ui-shared-hint__text');
    const cut = !!span && span.scrollWidth > span.clientWidth;
    this.tip.set(cut ? (span!.textContent ?? '').trim() : '');
  }

  /** Inside a checkbox / toggle label a click would flip the control: the icon is for reading only. */
  protected onClick(e: Event): void {
    if (this.iconOnly()) { e.preventDefault(); e.stopPropagation(); }
  }
}
