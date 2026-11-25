import { ChangeDetectionStrategy, Component, Injector, afterNextRender, computed, effect, inject, input, model, signal, untracked } from '@angular/core';
import { A11yModule } from '@angular/cdk/a11y';
import { UiTranslatePipe } from '@borassoft/ui-components';
import { UiSharedButtonComponent, UiSharedButtonGroupComponent } from '@borassoft/ui-components/buttons';

/** One stop of a tour. `target` is a CSS selector of the element to light up; none = a centred card (welcome, goodbye). */
export interface UiTourStep {
  target?: string;
  titleKey: string;
  textKey: string;
}

type Box = { top: number; left: number; width: number; height: number };

const GAP = 12;
const CARD_WIDTH = 340;

/**
 * A guided tour of the page: the rest of the screen dims, one element is lit and a card next to it says what it
 * is, with Skip, Back and Next. The host owns the steps and when the tour opens; a step whose target is not on the
 * page (hidden by a role or a plan, a collapsed menu) is left out, so one list serves every user. Escape or Skip
 * closes it at any step. Mount it once, in the shell.
 *
 *   <ui-shared-tour [steps]="steps" [(open)]="tourOpen" />
 */
@Component({
  selector: 'ui-shared-tour',
  standalone: true,
  imports: [A11yModule, UiTranslatePipe, UiSharedButtonComponent, UiSharedButtonGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-shared-tour.component.html',
  styleUrl: './ui-shared-tour.component.scss',
  host: {
    '(document:keydown.escape)': 'close()',
    '(window:resize)': 'measure()',
    '(window:scroll)': 'measure()',
  },
})
export class UiSharedTourComponent {
  steps = input.required<UiTourStep[]>();
  open = model(false);
  skipKey = input('tour.skip');
  backKey = input('wizard.back');
  nextKey = input('wizard.next');
  finishKey = input('wizard.finish');

  /** The steps whose target is on the page, fixed when the tour opens. */
  protected readonly shown = signal<UiTourStep[]>([]);
  protected readonly index = signal(0);
  protected readonly step = computed<UiTourStep | null>(() => (this.open() ? this.shown()[this.index()] ?? null : null));
  protected readonly isLast = computed(() => this.index() === this.shown().length - 1);
  /** The lit element's box in the viewport; null for a centred step. */
  protected readonly box = signal<Box | null>(null);
  protected readonly titleId = `ui-shared-tour-${Math.random().toString(36).slice(2)}`;

  protected readonly spotStyle = computed(() => {
    const b = this.box();
    return b
      ? { top: `${b.top - 4}px`, left: `${b.left - 4}px`, width: `${b.width + 8}px`, height: `${b.height + 8}px` }
      : { top: '50%', left: '50%', width: '0', height: '0' };
  });

  /**
   * The card sits beside the lit element (a side menu), else under or over it, anchored by whichever edge keeps
   * it on screen, so its height never has to be measured.
   */
  protected readonly cardStyle = computed<Record<string, string>>(() => {
    const b = this.box();
    if (!b) return {};
    const vw = window.innerWidth, vh = window.innerHeight;
    const width = Math.min(CARD_WIDTH, vw - 2 * GAP);
    const upperHalf = b.top + b.height / 2 < vh / 2;
    const beside = (side: Record<string, string>) => ({
      ...side,
      ...(upperHalf ? { top: `${Math.max(GAP, b.top)}px` } : { bottom: `${Math.max(GAP, vh - b.top - b.height)}px` }),
    });
    if (b.left + b.width + GAP + width <= vw) return beside({ left: `${b.left + b.width + GAP}px` });
    if (b.left - GAP - width >= 0) return beside({ right: `${vw - b.left + GAP}px` });
    return {
      left: `${Math.max(GAP, Math.min(b.left, vw - width - GAP))}px`,
      ...(upperHalf ? { top: `${b.top + b.height + GAP}px` } : { bottom: `${vh - b.top + GAP}px` }),
    };
  });

  constructor() {
    const injector = inject(Injector);
    effect(() => {
      if (!this.open()) { untracked(() => this.shown.set([])); return; }
      const steps = this.steps();
      // After the render: the host may open the tour in the same pass that draws the menu it points at.
      afterNextRender(() => {
        this.shown.set(steps.filter(s => !s.target || visible(s.target)));
        this.index.set(0);
        if (!this.shown().length) this.open.set(false);
      }, { injector });
    });
    effect(() => {
      const target = this.step()?.target;
      untracked(() => {
        if (target) document.querySelector(target)?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        this.measure();
      });
    });
  }

  protected measure(): void {
    const target = this.step()?.target;
    const r = target ? document.querySelector(target)?.getBoundingClientRect() : null;
    this.box.set(r ? { top: r.top, left: r.left, width: r.width, height: r.height } : null);
  }

  protected go(delta: number): void {
    this.index.update(i => i + delta);
  }

  protected close(): void {
    if (this.open()) this.open.set(false);
  }
}

function visible(selector: string): boolean {
  return (document.querySelector(selector)?.getClientRects().length ?? 0) > 0;
}
