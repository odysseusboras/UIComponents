import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { UiTranslatePipe } from '@borassoft/ui-components';
import { UiSharedButtonComponent } from '@borassoft/ui-components/buttons';

/** One wizard step. `link` makes the step header a router link (the host routes between steps). */
export interface WizardStep {
  key: string;
  labelKey: string;
  link?: any[] | string;
}

/**
 * A multi-step form frame: a numbered step strip on top, the current step's content in the
 * middle, Back / Next (or Finish) on the bottom. The host owns the state: it says which step is
 * active, which steps are done and whether Next is allowed; it navigates on `back` / `next`
 * (or through each step's `link`). Extra footer buttons ("Save draft") go in `[slot=actions]`.
 *
 *   <ui-shared-wizard [steps]="steps" [active]="step()" [done]="done()" [canNext]="form.valid"
 *                     finishKey="activity.submit" (back)="go(-1)" (next)="go(+1)" (finish)="submit()">
 *     <router-outlet />
 *     <ui-shared-button slot="actions" labelKey="activity.saveDraft" (click)="saveDraft()" />
 *   </ui-shared-wizard>
 */
@Component({
  selector: 'ui-shared-wizard',
  standalone: true,
  imports: [NgTemplateOutlet, RouterLink, MatIconModule, UiTranslatePipe, UiSharedButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-shared-wizard.component.html',
  styleUrl: './ui-shared-wizard.component.scss',
})
export class UiSharedWizardComponent {
  steps = input.required<WizardStep[]>();
  /** Key of the active step. */
  active = input.required<string>();
  /** Keys of the steps already completed (clickable in the strip). */
  done = input<string[]>([]);
  canNext = input(true, { transform: booleanAttribute });
  canFinish = input(true, { transform: booleanAttribute });
  busy = input(false, { transform: booleanAttribute });
  backKey = input('wizard.back');
  nextKey = input('wizard.next');
  finishKey = input('wizard.finish');

  back = output<void>();
  next = output<void>();
  finish = output<void>();

  readonly activeIndex = computed(() => Math.max(0, this.steps().findIndex(s => s.key === this.active())));
  readonly isLast = computed(() => this.activeIndex() === this.steps().length - 1);
}
