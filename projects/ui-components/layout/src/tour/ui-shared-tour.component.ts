import { ChangeDetectionStrategy, Component, ElementRef, Injector, NgZone, afterNextRender, computed, effect, inject, input, model, signal, untracked } from '@angular/core';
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
  host: { '(document:keydown.escape)': 'close()' },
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
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zoom = signal(1);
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
    const vw = window.innerWidth / this.zoom(), vh = window.innerHeight / this.zoom();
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
    const zone = inject(NgZone);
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
    // The lit box follows its element frame by frame while a step shows: a menu that scrolls on its own, an image
    // above it that loads late, a resize or a smooth scroll all move the element after the step has opened.
    effect(onCleanup => {
      const target = this.step()?.target;
      if (target) document.querySelector(target)?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      let frame = 0;
      const follow = () => {
        this.measure(target);
        frame = requestAnimationFrame(follow);
      };
      // Outside the zone: a frame loop inside it would run the app's change detection sixty times a second.
      zone.runOutsideAngular(() => untracked(follow));
      onCleanup(() => cancelAnimationFrame(frame));
    });
  }

  private measure(target: string | undefined): void {
    const r = target ? document.querySelector(target)?.getBoundingClientRect() : null;
    // An app may zoom its root (`html { zoom: 0.8 }`): the browser measures in screen pixels, but a `top` / `left`
    // written inside the zoomed page is scaled again, so every measure is brought back to the page's own pixels.
    // Read on the parent: the host itself has no box (display: contents) and always answers 1.
    const z = (this.host.nativeElement.parentElement as (HTMLElement & { currentCSSZoom?: number }) | null)?.currentCSSZoom || 1;
    if (z !== this.zoom()) this.zoom.set(z);
    const next = r ? { top: r.top / z, left: r.left / z, width: r.width / z, height: r.height / z } : null;
    const now = this.box();
    const same = now && next ? now.top === next.top && now.left === next.left && now.width === next.width && now.height === next.height : now === next;
    if (!same) this.box.set(next);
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
