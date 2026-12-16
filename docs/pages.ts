// The docs catalogue: one page per component, one snippet per functionality. `html` is the demo's template
// (rendered live and shown verbatim); `ts` is the component code the snippet relies on, shown under it.
import { Provider } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { UI_DATE_FORMAT } from '@borassoft/ui-components';
import { UiHealthService, UI_MENU_HUB_IS_ADMIN, provideUiBreadcrumbs } from '@borassoft/ui-components/layout';

export interface Demo { t: string; html: string; ts?: string; providers?: Provider[] }
export interface Page { id: string; title: string; entry: string; file?: string; demos: Demo[] }

const crumbs = provideUiBreadcrumbs([
  { path: 'admin', labelKey: 'demo.nav.admin', redirect: 'companies', children: [
    { path: 'companies', labelKey: 'demo.nav.companies', children: [{ path: ':id' }] },
  ] },
]);

export const PAGES: Page[] = [
  // ---------------------------------------------------------------- buttons
  { id: 'button', title: 'Button', entry: 'buttons', file: 'buttons/src/button/ui-shared-button.component.ts', demos: [
    { t: 'Variants', html: `
<ui-shared-button variant="primary" label="Primary" />
<ui-shared-button variant="secondary" label="Secondary" />
<ui-shared-button variant="accent" label="Accent" />
<ui-shared-button variant="danger" label="Danger" />
<ui-shared-button variant="danger-filled" label="Danger filled" />
<ui-shared-button variant="text" label="Text" />
<ui-shared-button variant="pill" icon="apartment" iconEnd="expand_more" label="Acme Ltd" />` },
    { t: 'Sizes', html: `
<ui-shared-button variant="primary" size="sm" label="Small" />
<ui-shared-button variant="primary" size="md" label="Medium" />
<ui-shared-button variant="primary" size="lg" label="Large" />` },
    { t: 'Icons and translated labels', html: `
<ui-shared-button variant="primary" icon="add" labelKey="demo.add" />
<ui-shared-button iconEnd="arrow_forward" labelKey="wizard.next" />
<ui-shared-button icon="download" label="Export" tooltipKey="demo.exportHint" />` },
    { t: 'Loading and disabled', html: `
<ui-shared-button variant="primary" [loading]="true" loadingKey="common.saving" labelKey="common.save" />
<ui-shared-button variant="primary" [loading]="true" labelKey="common.save" />
<ui-shared-button variant="primary" disabled labelKey="common.save" />` },
    { t: 'Router link and full width', html: `
<ui-shared-button variant="accent" icon="open_in_new" label="Open companies" routerLink="/admin/companies" [queryParams]="{ page: 2 }" />
<ui-shared-button variant="primary" block label="Sign in" />` },
    { t: 'Projected content as the label', html: `
<ui-shared-button variant="pill">
  <ui-shared-avatar name="Odysseas Boras" /> Odysseas
</ui-shared-button>` },
    { t: 'Click and submit', html: `
<form (ngSubmit)="log('submitted')">
  <ui-shared-button label="Click me" (click)="log('clicked')" />
  <ui-shared-button variant="primary" type="submit" label="Submit" />
</form>
<p class="docs-out">{{ last() }}</p>` },
  ] },
  { id: 'icon-button', title: 'Icon button', entry: 'buttons', file: 'buttons/src/icon-button/ui-shared-icon-button.component.ts', demos: [
    { t: 'Tones', html: `
<ui-shared-icon-button icon="edit" tooltipKey="common.edit" />
<ui-shared-icon-button icon="delete" tone="danger" tooltipKey="common.delete" />
<ui-shared-icon-button icon="star" tone="accent" tooltipKey="demo.favourite" />
<ui-shared-icon-button icon="warning" tone="warning" tooltipKey="demo.warning" />` },
    { t: 'Sizes', html: `
<ui-shared-icon-button icon="settings" size="sm" tooltipKey="demo.settings" />
<ui-shared-icon-button icon="settings" size="md" tooltipKey="demo.settings" />` },
    { t: 'Badge, toggle and disabled', html: `
<ui-shared-icon-button icon="notifications" size="md" [badge]="4" tooltipKey="demo.notifications" />
<ui-shared-icon-button icon="star" tone="accent" [pressed]="fav" (click)="fav = !fav" tooltipKey="demo.favourite" />
<ui-shared-icon-button icon="delete" tone="danger" disabled tooltipKey="common.delete" />` },
  ] },
  { id: 'button-group', title: 'Button group', entry: 'buttons', file: 'buttons/src/button-group/ui-shared-button-group.component.ts', demos: [
    { t: 'Alignment', html: `
@for (a of ['end', 'start', 'between', 'center']; track a) {
  <ui-shared-button-group [align]="$any(a)">
    <ui-shared-button [label]="a" />
    <ui-shared-button variant="primary" label="Save" />
  </ui-shared-button-group>
}` },
    { t: 'Divided form footer', html: `
<ui-shared-button-group divided>
  <ui-shared-button labelKey="common.cancel" />
  <ui-shared-button variant="primary" labelKey="common.save" />
</ui-shared-button-group>` },
    { t: 'Stacked', html: `
<div style="max-width: 320px">
  <ui-shared-button-group stack>
    <ui-shared-button variant="primary" label="Sign in" />
    <ui-shared-button label="Create an account" />
  </ui-shared-button-group>
</div>` },
    { t: 'Stack only when narrow', html: `
<div style="max-width: 420px">
  <ui-shared-button-group stack="narrow">
    <ui-shared-button label="Back" />
    <ui-shared-button variant="primary" label="Continue" />
  </ui-shared-button-group>
</div>` },
  ] },
  { id: 'menu', title: 'Menu', entry: 'buttons', file: 'buttons/src/menu/ui-shared-menu.component.ts', demos: [
    { t: 'Trigger and items', html: `
<ui-shared-menu (opened)="log('opened')" (closed)="log('closed')">
  <ui-shared-button slot="trigger" iconEnd="arrow_drop_down" label="Actions" />
  <ui-shared-menu-item icon="edit" labelKey="common.edit" (click)="log('edit')" />
  <ui-shared-menu-item icon="content_copy" label="Duplicate" (click)="log('duplicate')" />
  <ui-shared-divider />
  <ui-shared-menu-item icon="delete" labelKey="common.delete" danger (click)="log('delete')" />
</ui-shared-menu>
<p class="docs-out">{{ last() }}</p>` },
    { t: 'Aligned to the end, icon trigger', html: `
<ui-shared-menu align="end">
  <ui-shared-icon-button slot="trigger" icon="more_vert" tooltipKey="core.grid.rowActions" />
  <ui-shared-menu-item icon="open_in_new" label="Open" link="/admin/companies" />
  <ui-shared-menu-item icon="archive" label="Archive" disabled />
</ui-shared-menu>` },
    { t: 'Wide and flush panel with custom rows', html: `
<ui-shared-menu wide flush>
  <ui-shared-icon-button slot="trigger" icon="notifications" size="md" [badge]="2" tooltipKey="demo.notifications" />
  <ui-shared-menu-item>
    <div><b>Invoice 2026-114 submitted</b><br><small>2 minutes ago</small></div>
  </ui-shared-menu-item>
  <ui-shared-menu-item>
    <div><b>Export ready</b><br><small>1 hour ago</small></div>
  </ui-shared-menu-item>
</ui-shared-menu>` },
  ] },
  { id: 'menu-item', title: 'Menu item', entry: 'buttons', file: 'buttons/src/menu/menu-item/ui-shared-menu-item.component.ts', demos: [
    { t: 'Icon, danger, disabled, link', html: `
<ui-shared-menu>
  <ui-shared-button slot="trigger" label="Open menu" />
  <ui-shared-menu-item icon="edit" labelKey="common.edit" />
  <ui-shared-menu-item icon="link" label="Go to companies" link="/admin/companies" />
  <ui-shared-menu-item icon="lock" label="Locked" disabled />
  <ui-shared-menu-item icon="delete" labelKey="common.delete" danger />
</ui-shared-menu>` },
  ] },
  { id: 'button-content', title: 'Button content', entry: 'buttons', file: 'buttons/src/button/button-content/ui-shared-button-content.component.ts', demos: [
    { t: 'Icon, label, trailing icon, loading', html: `
<ui-shared-button-content icon="cloud_upload" label="Upload" iconEnd="chevron_right" />
<br>
<ui-shared-button-content [loading]="true" loadingKey="common.saving" label="Save" />` },
  ] },

  // ---------------------------------------------------------------- display
  { id: 'icon', title: 'Icon', entry: 'display', file: 'display/src/icon/ui-shared-icon.component.ts', demos: [
    { t: 'Sizes', html: `
<ui-shared-icon name="receipt_long" size="sm" />
<ui-shared-icon name="receipt_long" size="md" />
<ui-shared-icon name="receipt_long" size="lg" />` },
    { t: 'Tones', html: `
@for (t of ['inherit', 'muted', 'accent', 'danger', 'success', 'warning', 'info']; track t) {
  <ui-shared-icon name="circle" [tone]="$any(t)" />
}` },
    { t: 'Badge', html: `
<ui-shared-icon name="notifications" [badge]="3" />
<ui-shared-icon name="mail" badge="99+" />
<ui-shared-icon name="inbox" [badge]="0" />` },
  ] },
  { id: 'status-chip', title: 'Status chip', entry: 'display', file: 'display/src/status-chip/ui-shared-status-chip.component.ts', demos: [
    { t: 'Tones', html: `
<ui-shared-status-chip tone="ok">Active</ui-shared-status-chip>
<ui-shared-status-chip tone="warn">Pending</ui-shared-status-chip>
<ui-shared-status-chip tone="bad">Rejected</ui-shared-status-chip>
<ui-shared-status-chip tone="info">Draft</ui-shared-status-chip>
<ui-shared-status-chip tone="muted">Archived</ui-shared-status-chip>` },
    { t: 'Icon, dot, outline, large', html: `
<ui-shared-status-chip tone="ok" icon="check_circle">Submitted</ui-shared-status-chip>
<ui-shared-status-chip tone="bad" dot>Offline</ui-shared-status-chip>
<ui-shared-status-chip tone="info" outline>Beta</ui-shared-status-chip>
<ui-shared-status-chip tone="warn" size="lg" icon="schedule">Waiting for approval</ui-shared-status-chip>` },
    { t: 'Tooltip and activeTone()', html: `
<ui-shared-status-chip tone="bad" dot tooltip="The tax office rejected the XML (code 204)">Error</ui-shared-status-chip>
<ui-shared-status-chip [tone]="activeTone(false)">Active</ui-shared-status-chip>
<ui-shared-status-chip [tone]="activeTone(true)">Deleted</ui-shared-status-chip>`, ts: `
import { activeTone } from '@borassoft/ui-components/display';
activeTone = activeTone;   // isDeleted → 'bad', otherwise 'ok'` },
  ] },
  { id: 'stat-tile', title: 'Stat tile', entry: 'display', file: 'display/src/stat-tile/ui-shared-stat-tile.component.ts', demos: [
    { t: 'Value, tone and sub line', html: `
<div class="docs-row">
  <ui-shared-stat-tile icon="trending_up" label="Income" [value]="12480 | uiMoney" tone="ok">Net {{ 10064 | uiMoney }}</ui-shared-stat-tile>
  <ui-shared-stat-tile icon="warning" label="Rejected" [value]="3" tone="bad" />
  <ui-shared-stat-tile icon="hourglass_top" label="Pending" [value]="14" tone="warn" />
  <ui-shared-stat-tile icon="people" label="Customers" [value]="null" />
</div>` },
    { t: 'Loading and link', html: `
<div class="docs-row">
  <ui-shared-stat-tile icon="receipt_long" label="Invoices" [value]="248" [loading]="true" />
  <ui-shared-stat-tile icon="receipt_long" label="Invoices" [value]="248" [link]="['/admin/companies']" [queryParams]="{ status: 'open' }" />
</div>` },
  ] },
  { id: 'display-date', title: 'Display date', entry: 'display', file: 'display/src/display-date/ui-shared-display-date.component.ts', demos: [
    { t: 'Any date value, one format', html: `
<p><ui-shared-display-date [value]="today" /></p>
<p><ui-shared-display-date value="2026-03-25T09:30:00Z" /></p>
<p><ui-shared-display-date [value]="1767225600000" /></p>` },
    { t: 'Empty and unparsable values', html: `
<p><ui-shared-display-date [value]="null" /></p>
<p><ui-shared-display-date [value]="null" empty="never" /></p>
<p><ui-shared-display-date value="not a date" empty="n/a" /></p>` },
    { t: 'The month a date falls in', html: `
<p><ui-shared-display-date [value]="today" mode="month" /></p>
<p><ui-shared-display-date value="2026-03-25T09:30:00Z" mode="month" /></p>` },
    { t: 'App-wide format from UI_DATE_FORMAT', html: `<ui-shared-display-date [value]="today" />`,
      ts: `providers: [{ provide: UI_DATE_FORMAT, useValue: 'EEEE d MMMM y' }]`, providers: [{ provide: UI_DATE_FORMAT, useValue: 'EEEE d MMMM y' }] },
  ] },
  { id: 'qr-code', title: 'QR code', entry: 'display', file: 'display/src/qr-code/ui-shared-qr-code.component.ts', demos: [
    { t: 'Sized by its parent', html: `
<div class="docs-row">
  <ui-shared-qr-code value="https://borassoft.com/verify/2026-114" style="width: 96px; height: 96px" />
  <ui-shared-qr-code value="https://borassoft.com/verify/2026-114" style="width: 160px; height: 160px" />
</div>` },
  ] },
  { id: 'avatar', title: 'Avatar', entry: 'display', file: 'display/src/avatar/ui-shared-avatar.component.ts', demos: [
    { t: 'Initials, two sizes', html: `
<ui-shared-avatar name="Odysseas Boras" />
<ui-shared-avatar name="maria papadopoulou" />
<ui-shared-avatar name="Nikos" />
<ui-shared-avatar name="Eleni Dimitriou" size="lg" />` },
  ] },
  { id: 'image', title: 'Image', entry: 'display', file: 'display/src/image/ui-shared-image.component.ts', demos: [
    { t: 'Height and max width', html: `
<ui-shared-image [src]="logo" alt="Acme" [height]="24" />
<ui-shared-image [src]="logo" alt="Acme" [height]="48" />
<ui-shared-image [src]="logo" alt="Acme" [height]="48" [maxWidth]="60" />` },
    { t: 'Fallback text', html: `
<ui-shared-image [src]="null" fallback="Acme Ltd" />
<ui-shared-image src="/missing.png" fallback="Broken link" />` },
    { t: 'Full width', html: `
<div style="width: 300px; border: 1px dashed var(--ui-line)">
  <ui-shared-image [src]="photos[0]" fullWidth [height]="200" />
</div>` },
  ] },
  { id: 'carousel', title: 'Carousel', entry: 'display', file: 'display/src/carousel/ui-shared-carousel.component.ts', demos: [
    { t: 'Auto-play with content on top', html: `
<ui-shared-carousel [images]="photos" [interval]="3000" style="height: 220px; --ui-carousel-veil: rgba(0,0,0,.25)">
  <h2 style="color: #fff; margin: 0">Find people to climb with</h2>
</ui-shared-carousel>` },
    { t: 'Manual only', html: `<ui-shared-carousel [images]="photos" [interval]="0" style="height: 160px" />` },
  ] },
  { id: 'hint', title: 'Hint', entry: 'display', file: 'display/src/hint/ui-shared-hint.component.ts', demos: [
    { t: 'Text line, clamped with the whole text on hover', html: `
<div style="max-width: 360px">
  <ui-shared-hint text="The logo shows on every invoice PDF and in the e-mails sent to your customers." />
  <ui-shared-hint [clamp]="false" text="Not clamped: this line wraps when it is longer than its box, so nothing is cut." />
</div>` },
    { t: 'Icon only (tooltip)', html: `<label>VAT number <ui-shared-hint iconOnly text="9 digits, no country prefix" /></label>` },
    { t: 'Tones', html: `
<ui-shared-hint tone="warning" text="The certificate expires in 12 days." />
<ui-shared-hint tone="danger" text="The upload failed: the file is larger than 5 MB." />
<ui-shared-hint textKey="demo.hintKey" />` },
  ] },
  { id: 'inactive-value', title: 'Inactive value', entry: 'display', file: 'display/src/inactive-value/ui-shared-inactive-value.component.ts', demos: [
    { t: 'Active and soft-deleted reference', html: `
<p><ui-shared-inactive-value label="Attica" /></p>
<p><ui-shared-inactive-value label="Ionian Islands" [inactive]="true" /></p>` },
  ] },

  // ---------------------------------------------------------------- feedback
  { id: 'confirm', title: 'Confirm dialog', entry: 'feedback', file: 'feedback/src/confirm-dialog/ui-shared-confirm-dialog.component.ts', demos: [
    { t: 'Warn (default) with translation keys', html: `
<ui-shared-button variant="danger" icon="delete" label="Delete company" (click)="ask()" />
<p class="docs-out">{{ last() }}</p>`, ts: `
confirm = inject(UiConfirmService);
ask() {
  this.confirm.confirm({ titleKey: 'demo.confirm.title', messageKey: 'demo.confirm.message' })
    .subscribe(() => this.log('confirmed'));   // emits only on Yes
}` },
    { t: 'Primary, literal texts, custom buttons', html: `
<ui-shared-button variant="primary" label="Publish" (click)="askPrimary()" />
<p class="docs-out">{{ last() }}</p>`, ts: `
askPrimary() {
  this.confirm.confirm({
    titleText: 'Publish the report?', messageText: 'It becomes visible to the whole team.',
    variant: 'primary', confirmKey: 'demo.publish', cancelKey: 'common.cancel',
  }).subscribe(() => this.log('published'));
}` },
  ] },
  { id: 'notification', title: 'Notifications', entry: 'feedback', file: 'feedback/src/notification/notification.service.ts', demos: [
    { t: 'Success, info, warn, error', html: `
<ui-shared-button label="Success" (click)="notify.success('Saved')" />
<ui-shared-button label="Info" (click)="notify.info('3 new invoices')" />
<ui-shared-button label="Warn" (click)="notify.warn('The certificate expires soon')" />
<ui-shared-button label="Error" (click)="notify.error('Could not reach the server')" />
<ui-shared-button label="Custom duration" (click)="notify.info('Stays 10 s', { duration: 10000 })" />`, ts: `notify = inject(UiNotificationService);` },
  ] },
  { id: 'loading-overlay', title: 'Loading overlay', entry: 'feedback', file: 'feedback/src/loading-overlay/ui-shared-loading-overlay.component.ts', demos: [
    { t: 'Grace period: fast work never flashes', html: `
<ui-shared-loading-overlay />
<ui-shared-button label="Fast call (150 ms)" (click)="busy(150)" />
<ui-shared-button variant="primary" label="Slow call (2 s)" (click)="busy(2000)" />`, ts: `
loading = inject(UiLoadingService);
busy(ms: number) {
  this.loading.start();                          // blocks input at once
  setTimeout(() => this.loading.stop(), ms);     // the ring shows only after 250 ms
}` },
  ] },
  { id: 'spinner', title: 'Spinner', entry: 'feedback', file: 'feedback/src/spinner/ui-shared-spinner.component.ts', demos: [
    { t: 'Sizes in px', html: `
<ui-shared-spinner [size]="16" />
<ui-shared-spinner />
<ui-shared-spinner size="48" />` },
  ] },
  { id: 'progress-bar', title: 'Progress bar', entry: 'feedback', file: 'feedback/src/progress-bar/ui-shared-progress-bar.component.ts', demos: [
    { t: 'Determinate and indeterminate', html: `
<ui-shared-progress-bar [value]="progress()" />
<ui-shared-button size="sm" label="+10" (click)="progress.set((progress() + 10) % 110)" />
<br><br>
<ui-shared-progress-bar />` },
  ] },

  // ---------------------------------------------------------------- grid
  { id: 'grid', title: 'Grid', entry: 'grid', file: 'grid/src/grid/ui-shared-grid.component.ts', demos: [
    { t: 'Columns, sorting, paging', html: `
<ui-shared-grid [source]="people" initialSortField="Name" [initialPageSize]="5" [pageSizeOptions]="[5, 10, 20]">
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="email" labelKey="demo.col.email" sortField="Email">
    <ng-template #cell let-p>{{ p.email }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="joined" labelKey="demo.col.joined" sortField="Joined" align="right" width="8rem">
    <ng-template #cell let-p>{{ p.joined }}</ng-template>
  </ui-shared-grid-column>
</ui-shared-grid>`, ts: `
// any OdataSource<T>; in an app: get: q => fetchOdataPage(http, '/odata/People', q, {}, toView)
people: OdataSource<Person> = memorySource();` },
    { t: 'Filters: text, select, segmented', html: `
<ui-shared-grid #g [source]="people" [initialPageSize]="5">
  <ui-shared-segmented [options]="statusOptions" initial="active" [clauseBuilder]="statusClause" />
  <ui-shared-text-input labelKey="demo.search" [fields]="['Name', 'Email']" />
  <ui-shared-select labelKey="demo.country" [options]="countries" field="Country" />
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="country" labelKey="demo.country" sortField="Country">
    <ng-template #cell let-p>{{ p.country }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="status" labelKey="demo.col.status">
    <ng-template #cell let-p><ui-shared-status-chip [tone]="activeTone(p.isDeleted)">{{ p.isDeleted ? 'Deleted' : 'Active' }}</ui-shared-status-chip></ng-template>
  </ui-shared-grid-column>
</ui-shared-grid>
<p class="docs-out">$filter: {{ g.lastQuery()?.filter }}</p>`, ts: `
statusOptions = SOFT_DELETE_STATUS_OPTIONS;    // Active / Deleted / All
statusClause = softDeleteClauseBuilder;         // 'IsDeleted eq false' …` },
    { t: 'Multi-select, date and advanced search', html: `
<ui-shared-grid #g [source]="people" storageKey="docs.advanced" [initialPageSize]="5">
  <ui-shared-multi-select labelKey="demo.role" [options]="roles" field="Role" />
  <div uiGridAdvanced>
    <ui-shared-date-input labelKey="demo.joinedFrom" [clauseBuilder]="from" />
    <ui-shared-select labelKey="demo.country" [options]="countries" field="Country" />
  </div>
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="role" labelKey="demo.role" sortField="Role">
    <ng-template #cell let-p>{{ p.role }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="joined" labelKey="demo.col.joined" sortField="Joined">
    <ng-template #cell let-p>{{ p.joined }}</ng-template>
  </ui-shared-grid-column>
</ui-shared-grid>
<p class="docs-out">$filter: {{ g.lastQuery()?.filter }}</p>`, ts: `from = (day: string) => \`Joined ge \${day}\`;   // day = 'YYYY-MM-DD'` },
    { t: 'Row actions and row click', html: `
<ui-shared-grid [source]="people" [initialPageSize]="5" (rowClick)="log('rowClick', $event.name)">
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="role" labelKey="demo.role">
    <ng-template #cell let-p>{{ p.role }}</ng-template>
  </ui-shared-grid-column>
  <ng-template #actions let-p>
    <ui-shared-menu-item icon="open_in_new" label="Open" (click)="log('open', p.name)" />
    @if (p.role !== 'Admin') {
      <ui-shared-menu-item icon="delete" labelKey="common.delete" danger (click)="log('delete', p.name)" />
    }
  </ng-template>
</ui-shared-grid>
<p class="docs-out">{{ last() }}</p>` },
    { t: 'Selection and bulk actions', html: `
<ui-shared-grid #g [source]="people" selectable [canSelect]="notDeleted" [preselect]="isAdmin" [initialPageSize]="5">
  <ui-shared-segmented [options]="statusOptions" initial="all" [clauseBuilder]="statusClause" />
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="role" labelKey="demo.role">
    <ng-template #cell let-p>{{ p.role }}</ng-template>
  </ui-shared-grid-column>
  <ng-template #bulkActions let-rows>
    <ui-shared-button size="sm" [label]="'Email ' + rows.length" icon="mail" />
  </ng-template>
</ui-shared-grid>`, ts: `
notDeleted = (p: Person) => !p.isDeleted;    // [canSelect]
isAdmin = (p: Person) => p.role === 'Admin'; // [preselect]` },
    { t: 'Master-detail', html: `
<ui-shared-grid [source]="people" [initialPageSize]="5">
  <ui-shared-grid-column key="name" labelKey="demo.col.name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ng-template #detail let-p>
    <ui-shared-hint [text]="rowDetail(p)" />
  </ng-template>
</ui-shared-grid>` },
    { t: 'Persisted layout, hidden columns, empty state', html: `
<ui-shared-grid [source]="people" storageKey="docs.people" [defaultHidden]="['email']" [initialPageSize]="5" emptyKey="demo.empty">
  <ui-shared-text-input labelKey="demo.search" [fields]="['Name']" />
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="email" labelKey="demo.col.email">
    <ng-template #cell let-p>{{ p.email }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="country" labelKey="demo.country">
    <ng-template #cell let-p>{{ p.country }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-button slot="empty-actions" variant="primary" icon="add" label="Add person" />
</ui-shared-grid>` },
  ] },
  { id: 'grid-column', title: 'Grid column', entry: 'grid', file: 'grid/src/grid-column/ui-shared-grid-column.component.ts', demos: [
    { t: 'Sort field, alignment, width, custom cell', html: `
<ui-shared-grid [source]="people" [initialPageSize]="5">
  <ui-shared-grid-column key="person" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>
      <span style="display: inline-flex; gap: .5rem; align-items: center"><ui-shared-avatar [name]="p.name" /> {{ p.name }}</span>
    </ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="id" labelKey="demo.col.id" align="right" width="5rem">
    <ng-template #cell let-p>{{ p.id }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="country" labelKey="demo.country" align="center" width="7rem">
    <ng-template #cell let-p>{{ p.country }}</ng-template>
  </ui-shared-grid-column>
</ui-shared-grid>` },
  ] },
  { id: 'pager', title: 'Pager', entry: 'grid', file: 'grid/src/pager/ui-shared-pager.component.ts', demos: [
    { t: 'Standalone pager', html: `
<ui-shared-pager [page]="page()" [pageSize]="pageSize()" [total]="236" [pageSizeOptions]="[10, 20, 50]"
                 (pageChange)="page.set($event)" (pageSizeChange)="pageSize.set($event); page.set(1)" />
<p class="docs-out">page {{ page() }}, size {{ pageSize() }}</p>` },
  ] },
  { id: 'grid-export', title: 'Grid export', entry: 'grid', file: 'grid/src/grid-export/ui-shared-grid-export.component.ts', demos: [
    { t: 'Excel / CSV of what the grid shows', html: `
<ui-shared-button-group>
  <ui-shared-grid-export [grid]="g" url="/api/people/export" fileNameKey="demo.peopleFile"
                         [columns]="{ joined: { format: 'date' } }" defaultSort="Name" />
</ui-shared-button-group>
<ui-shared-grid #g [source]="people" [initialPageSize]="5">
  <ui-shared-text-input labelKey="demo.search" [fields]="['Name']" />
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p>{{ p.name }}</ng-template>
  </ui-shared-grid-column>
  <ui-shared-grid-column key="joined" labelKey="demo.col.joined" sortField="Joined">
    <ng-template #cell let-p>{{ p.joined }}</ng-template>
  </ui-shared-grid-column>
</ui-shared-grid>`, ts: `// The API answers GET /api/people/export?$filter&$orderby&columns=[…]&fileType with the file (stubbed here).` },
  ] },
  { id: 'bulk-delete-restore', title: 'Bulk delete / restore', entry: 'grid', file: 'grid/src/bulk-delete-restore/ui-shared-bulk-delete-restore.component.ts', demos: [
    { t: 'Soft-delete buttons of the bulk bar', html: `
<ui-shared-grid #g [source]="people" selectable [initialPageSize]="5">
  <ui-shared-segmented [options]="statusOptions" initial="all" [clauseBuilder]="statusClause" />
  <ui-shared-grid-column key="name" labelKey="demo.col.name" sortField="Name">
    <ng-template #cell let-p><ui-shared-inactive-value [label]="p.name" [inactive]="p.isDeleted" /></ng-template>
  </ui-shared-grid-column>
  <ng-template #bulkActions let-rows>
    <ui-shared-bulk-delete-restore [rows]="rows" [deleteMany]="deleteMany" [restoreMany]="restoreMany" (done)="g.refresh()" />
  </ng-template>
</ui-shared-grid>`, ts: `
deleteMany = (ids: string[]) => this.api.delete(ids);    // Observable<unknown>
restoreMany = (ids: string[]) => this.api.restore(ids);` },
  ] },

  // ---------------------------------------------------------------- inputs
  { id: 'text-input', title: 'Text input', entry: 'inputs', file: 'inputs/src/text-input/ui-shared-text-input.component.ts', demos: [
    { t: 'Form control, required, max length, hint', html: `
<ui-shared-text-input [control]="form.controls.name" labelKey="demo.name" maxlength="50" hintKey="demo.nameHint" />
<ui-shared-text-input [control]="touchedName" labelKey="demo.name" />` },
    { t: 'Types, prefix and suffix', html: `
<ui-shared-text-input [control]="form.controls.email" labelKey="demo.email" type="email" autocomplete="email" />
<ui-shared-text-input [control]="form.controls.amount" labelKey="demo.amount" type="number" min="0" step="0.01">
  <span suffix>€</span>
</ui-shared-text-input>
<ui-shared-text-input labelKey="demo.search" type="search" placeholderKey="demo.searchPlaceholder">
  <ui-shared-icon prefix name="search" size="sm" />
</ui-shared-text-input>` },
    { t: 'Read-only', html: `<ui-shared-text-input [control]="form.controls.email" labelKey="demo.email" readonly hintText="Ask an admin to change it" />` },
    { t: 'As a grid filter', html: `<p>See <a href="#grid">Grid → Filters</a>: <code>[fields]</code> turns it into <code>contains()</code> on any of the fields.</p>` },
  ] },
  { id: 'textarea-input', title: 'Textarea input', entry: 'inputs', file: 'inputs/src/textarea-input/ui-shared-textarea-input.component.ts', demos: [
    { t: 'Rows, max length, read-only', html: `
<ui-shared-textarea-input [control]="form.controls.notes" labelKey="demo.notes" rows="4" maxlength="500" />
<ui-shared-textarea-input [control]="form.controls.notes" labelKey="demo.notes" readonly />` },
  ] },
  { id: 'select', title: 'Select', entry: 'inputs', file: 'inputs/src/select/ui-shared-select.component.ts', demos: [
    { t: 'Strict list with search', html: `
<ui-shared-select [control]="form.controls.country" labelKey="demo.country" [options]="countries" />
<p class="docs-out">value: {{ form.controls.country.value }}</p>` },
    { t: 'Nullable, descriptions, inactive option', html: `
<ui-shared-select [control]="form.controls.region" labelKey="demo.region" [options]="regions" nullable />`, ts: `
regions: SelectOption[] = [
  { value: 'att', label: 'Attica', description: 'Athens, Piraeus' },
  …
  { value: 'ion', label: 'Ionian Islands', inactive: true },   // shown only while it is the value
];` },
    { t: 'Free text', html: `
<ui-shared-select [control]="form.controls.mark" labelKey="demo.mark" [options]="marks" freeText inputMode="numeric" />
<p class="docs-out">value: {{ form.controls.mark.value }}</p>` },
    { t: 'Empty list, remembered choice', html: `
<ui-shared-select labelKey="demo.city" [options]="[]" disableWhenEmpty emptyHintKey="demo.pickCountry" />
<ui-shared-select labelKey="demo.country" [options]="countries" storageKey="docs.country" />` },
  ] },
  { id: 'multi-select', title: 'Multi-select', entry: 'inputs', file: 'inputs/src/multi-select/ui-shared-multi-select.component.ts', demos: [
    { t: 'Array of values, search, count from three picks', html: `
<ui-shared-multi-select [control]="form.controls.regions" labelKey="demo.regions" [options]="regions" hintKey="demo.regionsHint" />
<p class="docs-out">value: {{ form.controls.regions.value | json }}</p>` },
  ] },
  { id: 'year-select', title: 'Year select', entry: 'inputs', file: 'inputs/src/year-select/ui-shared-year-select.component.ts', demos: [
    { t: 'Current year ± range', html: `
<ui-shared-year-select [control]="form.controls.year" labelKey="demo.year" />
<ui-shared-year-select [control]="form.controls.year" labelKey="demo.year" [range]="2" nullable />` },
  ] },
  { id: 'period-picker', title: 'Period picker', entry: 'inputs', file: 'inputs/src/period-picker/ui-shared-period-picker.component.ts', demos: [
    { t: 'Year and span, remembered in the browser', html: `
<ui-shared-period-picker storagePrefix="demo.period" [years]="[2024, 2025]" [(span)]="periodSpan" [(year)]="periodYear" />
<p class="docs-out">{{ periodSpan() }} {{ periodYear() }}: {{ periodRange() | json }}</p>`,
      ts: `periodSpan = signal(uiStoredPeriod('demo.period').span);
periodYear = signal(uiStoredPeriod('demo.period').year);
periodRange = computed(() => uiPeriodRange(this.periodSpan(), this.periodYear()));` },
  ] },
  { id: 'date-input', title: 'Date input', entry: 'inputs', file: 'inputs/src/date-input/ui-shared-date-input.component.ts', demos: [
    { t: 'Day-first picker with min / max', html: `
<ui-shared-date-input [control]="form.controls.birthday" labelKey="demo.birthday" [min]="minDate" [max]="today" hintText="dd/MM/yyyy" />`,
      ts: `providers: [provideUiDates()]   // app.config.ts: day-first typing and display` },
  ] },
  { id: 'password-field', title: 'Password field', entry: 'inputs', file: 'inputs/src/password-field/ui-shared-password-field.component.ts', demos: [
    { t: 'Masked with reveal toggle', html: `<ui-shared-password-field [control]="form.controls.password" labelKey="demo.password" autocomplete="current-password" />` },
    { t: 'Strength meter and validators', html: `
<ui-shared-password-field [control]="form.controls.newPassword" labelKey="demo.newPassword" autocomplete="new-password" [strength]="true" />`,
      ts: `newPassword = new FormControl('', { validators: [Validators.required, strongPassword] });` },
    { t: 'Matching fields', html: `
<ui-shared-password-field [control]="passwords.controls.newPassword" labelKey="demo.newPassword" />
<ui-shared-password-field [control]="passwords.controls.confirmPassword" labelKey="demo.confirmPassword" />`,
      ts: `passwords = new FormGroup({ newPassword, confirmPassword }, { validators: matchingFields('newPassword', 'confirmPassword') });` },
  ] },
  { id: 'checkbox', title: 'Checkbox', entry: 'inputs', file: 'inputs/src/checkbox/ui-shared-checkbox.component.ts', demos: [
    { t: 'Form mode', html: `
<ui-shared-checkbox [control]="form.controls.agree" labelKey="demo.agree" hintKey="demo.agreeHint" />
<p class="docs-out">value: {{ form.controls.agree.value }}</p>` },
    { t: 'Selection mode', html: `
<ui-shared-checkbox [checked]="true" ariaLabelKey="demo.selectRow" (changed)="log('changed', $event)">Selected</ui-shared-checkbox>
<ui-shared-checkbox [indeterminate]="true" tooltipKey="demo.selectAll">Some selected</ui-shared-checkbox>
<ui-shared-checkbox disabled>Disabled</ui-shared-checkbox>
<p class="docs-out">{{ last() }}</p>` },
  ] },
  { id: 'toggle', title: 'Toggle', entry: 'inputs', file: 'inputs/src/toggle/ui-shared-toggle.component.ts', demos: [
    { t: 'Boolean control with hint', html: `
<ui-shared-toggle [control]="form.controls.notify" labelKey="demo.notify" hintKey="demo.notifyHint" />
<p class="docs-out">value: {{ form.controls.notify.value }}</p>` },
  ] },
  { id: 'radio-group', title: 'Radio group', entry: 'inputs', file: 'inputs/src/radio-group/ui-shared-radio-group.component.ts', demos: [
    { t: 'Row and column', html: `
<ui-shared-radio-group [control]="form.controls.plan" [options]="plans" labelKey="demo.plan" hintKey="demo.planHint" />
<ui-shared-radio-group [control]="form.controls.plan" [options]="plans" direction="column" />` },
  ] },
  { id: 'segmented', title: 'Segmented', entry: 'inputs', file: 'inputs/src/segmented/ui-shared-segmented.component.ts', demos: [
    { t: 'View state, remembered', html: `
<ui-shared-segmented [options]="years" [value]="year()" (valueChange)="year.set($event)" storageKey="docs.year" ariaLabelKey="demo.year" />
<p class="docs-out">year: {{ year() }}</p>` },
    { t: 'Form control with label and hint', html: `<ui-shared-segmented [control]="form.controls.unit" [options]="units" labelKey="demo.unit" hintKey="demo.unitHint" />` },
    { t: 'Disabled', html: `<ui-shared-segmented [options]="units" value="day" disabled />` },
  ] },
  { id: 'color-swatches', title: 'Color swatches', entry: 'inputs', file: 'inputs/src/color-swatches/ui-shared-color-swatches.component.ts', demos: [
    { t: 'Default presets, optional "none"', html: `
<ui-shared-color-swatches [control]="form.controls.color" optional />
<p class="docs-out">value: {{ form.controls.color.value }}</p>` },
    { t: 'Custom presets', html: `<ui-shared-color-swatches [control]="form.controls.color" [presets]="['#111827', '#6b7280', '#e11d48']" />` },
  ] },
  { id: 'file-button', title: 'File button', entry: 'inputs', file: 'inputs/src/file-button/ui-shared-file-button.component.ts', demos: [
    { t: 'Pick files', html: `
<ui-shared-file-button labelKey="demo.upload" accept="image/*" (filesSelected)="pickFiles($event)" />
<ui-shared-file-button labelKey="demo.uploadMany" icon="attach_file" variant="stroked" multiple (filesSelected)="pickFiles($event)" />
<p class="docs-out">{{ last() }}</p>` },
    { t: 'Loading, disabled, colour', html: `
<ui-shared-file-button labelKey="demo.upload" [loading]="true" loadingKey="demo.importing" />
<ui-shared-file-button labelKey="demo.upload" disabled />
<ui-shared-file-button labelKey="demo.upload" color="warn" />` },
  ] },
  { id: 'html-editor', title: 'HTML editor', entry: 'inputs', file: 'inputs/src/html-editor/ui-shared-html-editor.component.ts', demos: [
    { t: 'Source / preview, reactive forms', html: `
<form [formGroup]="form">
  <ui-shared-html-editor formControlName="body" rows="6" labelKey="demo.body" placeholder="<p>…</p>" />
</form>` },
  ] },

  // ---------------------------------------------------------------- layout
  { id: 'page-header', title: 'Page header', entry: 'layout', file: 'layout/src/page-header/ui-shared-page-header.component.ts', demos: [
    { t: 'Title, lede and actions', html: `
<ui-shared-page-header titleKey="demo.nav.companies" ledeKey="demo.companiesLede">
  <ui-shared-button slot="actions" variant="primary" icon="add" label="Add company" />
</ui-shared-page-header>` },
    { t: 'Literal texts and a back link', html: `
<ui-shared-page-header titleText="Acme Ltd" ledeText="Greece · VAT 099999999" [backLink]="['/admin/companies']" backKey="demo.nav.companies" [breadcrumb]="false" />` },
    { t: 'Imperative back', html: `
<ui-shared-page-header titleText="Invoice 2026-114" showBack (back)="log('back')" [showActions]="false" />
<p class="docs-out">{{ last() }}</p>` },
    { t: 'With the breadcrumb trail', html: `<ui-shared-page-header titleText="Acme Ltd" />`, providers: [crumbs], ts: `
// app.config.ts (the docs page sits at /admin/companies/42)
provideUiBreadcrumbs([
  { path: 'admin', labelKey: 'demo.nav.admin', redirect: 'companies', children: [
    { path: 'companies', labelKey: 'demo.nav.companies', children: [{ path: ':id' }] },
  ] },
])` },
  ] },
  { id: 'breadcrumb', title: 'Breadcrumb', entry: 'layout', file: 'layout/src/breadcrumb/ui-shared-breadcrumb.component.ts', demos: [
    { t: 'Trail from the registered tree', html: `<ui-shared-breadcrumb currentLabel="Acme Ltd" />`, providers: [crumbs], ts: `
provideUiBreadcrumbs([
  { path: 'admin', labelKey: 'demo.nav.admin', redirect: 'companies', children: [
    { path: 'companies', labelKey: 'demo.nav.companies', children: [{ path: ':id' }] },
  ] },
])
// a :param crumb without a label shows currentLabel, or UiBreadcrumbLabels.set('42', 'Acme Ltd')` },
  ] },
  { id: 'collapsible-panel', title: 'Collapsible panel', entry: 'layout', file: 'layout/src/collapsible-panel/ui-shared-collapsible-panel.component.ts', demos: [
    { t: 'Remembered open / closed state', html: `
<ui-shared-collapsible-panel titleKey="demo.stats" ledeKey="demo.statsLede" [badge]="3" storageKey="docs.stats">
  <div class="docs-row">
    <ui-shared-stat-tile icon="receipt_long" label="Invoices" [value]="248" />
    <ui-shared-stat-tile icon="warning" label="Rejected" [value]="3" tone="bad" />
  </div>
</ui-shared-collapsible-panel>` },
  ] },
  { id: 'side-drawer', title: 'Side drawer', entry: 'layout', file: 'layout/src/side-drawer/ui-shared-side-drawer.component.ts', demos: [
    { t: 'Edit form in a drawer', html: `
<ui-shared-button variant="primary" label="Edit person" (click)="drawerOpen.set(true)" />
<ui-shared-side-drawer [open]="drawerOpen()" titleKey="demo.editPerson" size="md" (close)="drawerOpen.set(false)">
  <ui-shared-text-input [control]="form.controls.name" labelKey="demo.name" />
  <ui-shared-text-input [control]="form.controls.email" labelKey="demo.email" type="email" />
  <ui-shared-button slot="actions" labelKey="common.cancel" (click)="drawerOpen.set(false)" />
  <ui-shared-button slot="actions" variant="primary" labelKey="common.save" (click)="drawerOpen.set(false)" />
</ui-shared-side-drawer>` },
    { t: 'Large or fixed width', html: `
<ui-shared-button label="Large drawer" (click)="drawerOpen.set(true)" />
<ui-shared-side-drawer [open]="drawerOpen()" titleKey="demo.details" size="lg" (close)="drawerOpen.set(false)">
  <p>size="lg", or [width]="'720px'" for an exact width.</p>
</ui-shared-side-drawer>` },
  ] },
  { id: 'side-panel', title: 'Side panel', entry: 'layout', file: 'layout/src/side-panel/ui-shared-side-panel.component.ts', demos: [
    { t: 'Collapsible, drag-resizable shell nav', html: `
<div style="height: 320px; border: 1px solid var(--ui-line); --header-h: 0px">
  <ui-shared-side-panel storageKey="docs.shell" [defaultWidth]="220" [minWidth]="180" [maxWidth]="360">
    <div slot="head"><h2 class="ui-shared-side-panel__title">Admin</h2><div class="ui-shared-side-panel__subtitle">Acme Ltd</div></div>
    <div slot="nav">
      <ui-shared-nav-list>
        <ui-shared-nav-item link="/admin/companies" icon="apartment" labelKey="demo.nav.companies" />
        <ui-shared-nav-item link="/admin/users" icon="people" labelKey="demo.nav.users" />
      </ui-shared-nav-list>
    </div>
    <div slot="content" style="padding: 1rem">Main content. Drag the right edge of the panel, or collapse it.</div>
  </ui-shared-side-panel>
</div>` },
  ] },
  { id: 'nav-list', title: 'Nav list', entry: 'layout', file: 'layout/src/nav-list/ui-shared-nav-list.component.ts', demos: [
    { t: 'Items, plain group, collapsible group', html: `
<div style="max-width: 260px">
  <ui-shared-nav-list>
    <ui-shared-nav-item link="/" icon="home" labelKey="demo.nav.home" exact />
    <ui-shared-nav-group labelKey="demo.nav.admin" />
    <ui-shared-nav-item link="/admin/companies" icon="apartment" labelKey="demo.nav.companies" />
    <ui-shared-nav-group labelKey="demo.nav.lists" icon="list" collapsible storageKey="docs.lists">
      <ui-shared-nav-item link="/lists/countries" icon="public" labelKey="demo.nav.countries" />
      <ui-shared-nav-item link="/lists/regions" icon="map" labelKey="demo.nav.regions" />
    </ui-shared-nav-group>
  </ui-shared-nav-list>
</div>`, ts: `// the docs page sits at /admin/companies/42, so "Companies" is the active item` },
  ] },
  { id: 'nav-item', title: 'Nav item', entry: 'layout', file: 'layout/src/nav-list/nav-item/ui-shared-nav-item.component.ts', demos: [
    { t: 'Active by route, exact match', html: `
<div style="max-width: 260px">
  <ui-shared-nav-list>
    <ui-shared-nav-item link="/admin" icon="shield" labelKey="demo.nav.admin" />
    <ui-shared-nav-item link="/admin" icon="shield" labelKey="demo.nav.adminExact" exact />
  </ui-shared-nav-list>
</div>` },
    { t: 'An action instead of a route (no link), in red', html: `
<div style="max-width: 260px">
  <ui-shared-nav-list>
    <ui-shared-nav-item link="/admin" icon="shield" labelKey="demo.nav.admin" />
    <ui-shared-nav-item danger icon="logout" labelKey="demo.nav.signOut" (click)="log('sign out')" />
  </ui-shared-nav-list>
</div>
<p class="docs-out">{{ last() }}</p>` },
  ] },
  { id: 'nav-group', title: 'Nav group', entry: 'layout', file: 'layout/src/nav-list/nav-group/ui-shared-nav-group.component.ts', demos: [
    { t: 'Label or collapsible section', html: `
<div style="max-width: 260px">
  <ui-shared-nav-list>
    <ui-shared-nav-group labelKey="demo.nav.reports" icon="bar_chart" />
    <ui-shared-nav-group labelKey="demo.nav.lists" icon="list" collapsible storageKey="docs.lists2">
      <ui-shared-nav-item link="/lists/countries" icon="public" labelKey="demo.nav.countries" />
    </ui-shared-nav-group>
  </ui-shared-nav-list>
</div>` },
  ] },
  { id: 'tabs', title: 'Tabs', entry: 'layout', file: 'layout/src/tabs/ui-shared-tabs.component.ts', demos: [
    { t: 'Content tabs, two-way selection', html: `
<ui-shared-tabs [selected]="tab()" (selectedChange)="tab.set($event)">
  <ui-shared-tab labelKey="demo.tabs.info" icon="info"><p>Company details.</p></ui-shared-tab>
  <ui-shared-tab label="Users (12)"><p>Rendered only while selected.</p></ui-shared-tab>
  <ui-shared-tab label="Billing" disabled><p>Disabled.</p></ui-shared-tab>
</ui-shared-tabs>
<p class="docs-out">selected: {{ tab() }}</p>` },
    { t: 'Routed tabs (nav bar)', html: `
<ui-shared-tabs>
  <ui-shared-tab link="/admin/companies/42" labelKey="demo.tabs.info" />
  <ui-shared-tab link="/admin/companies/42/users" label="Users" />
</ui-shared-tabs>` },
  ] },
  { id: 'tab', title: 'Tab', entry: 'layout', file: 'layout/src/tabs/tab/ui-shared-tab.component.ts', demos: [
    { t: 'Label, icon, link, disabled', html: `
<ui-shared-tabs>
  <ui-shared-tab label="Overview" icon="dashboard">Lazy content</ui-shared-tab>
  <ui-shared-tab labelKey="demo.tabs.info">Info</ui-shared-tab>
  <ui-shared-tab label="Soon" disabled />
</ui-shared-tabs>` },
  ] },
  { id: 'divider', title: 'Divider', entry: 'layout', file: 'layout/src/divider/ui-shared-divider.component.ts', demos: [
    { t: 'Horizontal and vertical', html: `
<p>Above</p>
<ui-shared-divider />
<p>Below</p>
<div class="docs-row" style="height: 32px; align-items: center">
  Bold <ui-shared-divider vertical /> Italic <ui-shared-divider vertical /> Underline
</div>` },
  ] },
  { id: 'section-title', title: 'Section title', entry: 'layout', file: 'layout/src/section-title/ui-shared-section-title.component.ts', demos: [
    { t: 'Group title over a hairline', html: `
<ui-shared-section-title labelKey="demo.identity" />
<ui-shared-text-input [control]="form.controls.name" labelKey="demo.name" />
<ui-shared-section-title label="Contact" />
<ui-shared-text-input [control]="form.controls.email" labelKey="demo.email" />` },
  ] },
  { id: 'app-header', title: 'App header', entry: 'layout', file: 'layout/src/app-header/ui-shared-app-header.component.ts', demos: [
    { t: 'Brand, nav and actions slots', html: `
<ui-shared-app-header style="position: static">
  <a slot="brand" class="ui-shared-app-header__brand"><span class="ui-shared-app-header__mark">B</span><span class="ui-shared-app-header__wordmark">Borassoft</span></a>
  <nav slot="nav"><ui-shared-button variant="text" label="Invoices" /><ui-shared-button variant="text" label="Customers" /></nav>
  <div slot="actions" class="docs-row">
    <ui-shared-icon-button icon="dark_mode" size="md" tooltipKey="demo.theme" (click)="theme.toggle()" />
    <span class="ui-shared-app-header__user"><ui-shared-avatar name="Odysseas Boras" />
      <span class="ui-shared-app-header__user-text"><span class="ui-shared-app-header__user-name">Odysseas Boras</span><span class="ui-shared-app-header__user-role">Admin</span></span></span>
  </div>
</ui-shared-app-header>` },
  ] },
  { id: 'app-footer', title: 'App footer', entry: 'layout', file: 'layout/src/app-footer/ui-shared-app-footer.component.ts', demos: [
    { t: 'Start, links and end slots', html: `
<ui-shared-app-footer>
  <span slot="start">© 2026 Borassoft</span>
  <ng-container slot="links"><a href="#app-footer">Terms</a><a href="#app-footer">Privacy</a></ng-container>
  <span slot="end">v1.0.0</span>
</ui-shared-app-footer>` },
  ] },
  { id: 'wizard', title: 'Wizard', entry: 'layout', file: 'layout/src/wizard/ui-shared-wizard.component.ts', demos: [
    { t: 'Host-driven steps', html: `
<ui-shared-wizard [steps]="steps" [active]="step()" [done]="done()" [canNext]="form.controls.name.valid"
                  finishKey="demo.submit" (back)="go(-1)" (next)="go(1)" (finish)="log('finish')">
  @switch (step()) {
    @case ('details') { <ui-shared-text-input [control]="form.controls.name" labelKey="demo.name" /> }
    @case ('people') { <ui-shared-multi-select [control]="form.controls.regions" labelKey="demo.regions" [options]="regions" /> }
    @case ('review') { <p>{{ form.controls.name.value }}: {{ form.controls.regions.value.join(', ') }}</p> }
  }
  <ui-shared-button slot="actions" label="Save draft" (click)="log('draft')" />
</ui-shared-wizard>
<p class="docs-out">{{ last() }}</p>`, ts: `
steps: WizardStep[] = [{ key: 'details', labelKey: … }, { key: 'people', … }, { key: 'review', … }];
step = signal('details');  done = signal<string[]>([]);` },
  ] },
  { id: 'tour', title: 'Tour', entry: 'layout', file: 'layout/src/tour/ui-shared-tour.component.ts', demos: [
    { t: 'Lit element, card with Skip / Back / Next; a step whose target is missing is left out', html: `
<ui-shared-button variant="primary" icon="tour" label="Start the tour" (click)="tourOpen.set(true)" />
<ui-shared-tour [steps]="tourSteps" [(open)]="tourOpen" />`, ts: `
tourOpen = signal(false);
tourSteps: UiTourStep[] = [
  { titleKey: 'demo.tour.welcome', textKey: 'demo.tour.welcomeText' },              // no target: centred
  { target: '#docs-nav', titleKey: 'demo.tour.menu', textKey: 'demo.tour.menuText' },
  { target: '#not-on-this-page', titleKey: 'demo.tour.menu', textKey: 'demo.tour.menuText' },  // skipped
  { target: '#docs-search', titleKey: 'demo.tour.search', textKey: 'demo.tour.searchText' },
];` },
  ] },
  { id: 'menu-hub', title: 'Menu hub', entry: 'layout', file: 'layout/src/menu-hub/ui-shared-menu-hub.component.ts', demos: [
    { t: 'Landing cards from route data', html: `<ui-shared-menu-hub />`, ts: `
{ path: 'lists', component: UiSharedMenuHubComponent, data: {
  titleKey: 'demo.nav.lists',
  cards: [
    { link: '/lists/countries', icon: 'public', nameKey: 'demo.nav.countries', textKey: 'demo.countriesText' },
    { link: '/lists/regions', icon: 'map', nameKey: 'demo.nav.regions', textKey: 'demo.regionsText' },
    { link: '/lists/roles', icon: 'shield', nameKey: 'demo.nav.roles', textKey: 'demo.rolesText', adminOnly: true },
  ] } satisfies UiMenuHubData }
providers: [{ provide: UI_MENU_HUB_IS_ADMIN, useValue: () => false }]   // hides adminOnly cards`, providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { data: {
        titleKey: 'demo.nav.lists',
        cards: [
          { link: '/lists/countries', icon: 'public', nameKey: 'demo.nav.countries', textKey: 'demo.countriesText' },
          { link: '/lists/regions', icon: 'map', nameKey: 'demo.nav.regions', textKey: 'demo.regionsText' },
          { link: '/lists/roles', icon: 'shield', nameKey: 'demo.nav.roles', textKey: 'demo.rolesText', adminOnly: true },
        ] } } } },
      { provide: UI_MENU_HUB_IS_ADMIN, useValue: () => false },
    ] },
  ] },
  { id: 'server-down', title: 'Server down', entry: 'layout', file: 'layout/src/server-down/ui-shared-server-down.component.ts', demos: [
    { t: 'Retry page behind withUiHealthGuard', html: `<ui-shared-server-down />`, ts: `
// app.routes.ts
export const routes = withUiHealthGuard([...appRoutes, { path: UI_SERVER_DOWN_PATH, component: UiSharedServerDownComponent }]);
// app.config.ts
{ provide: UI_HEALTH_URL, useValue: \`\${environment.api}/health\` }`, providers: [{ provide: UiHealthService, useValue: { check: () => of(false) } }] },
  ] },

  // ---------------------------------------------------------------- calendar
  { id: 'calendar', title: 'Calendar', entry: 'calendar', file: 'calendar/src/calendar/ui-shared-calendar.component.ts', demos: [
    { t: 'Month of all-day events, hover actions', html: `
<ui-shared-calendar [source]="events" [actions]="calendarActions" [maxPerDay]="2"
    (monthChange)="log('monthChange', $event)" (dateClick)="log('dateClick', $event)"
    (eventClick)="log('eventClick', $event)" (eventAction)="log('eventAction', $event)" />
<p class="docs-out">{{ last() }}</p>`, ts: `
events = (from: string, to: string): Observable<UiCalendarEvent<string>[]> =>
  this.api.events(from, to);   // [{ id, date: 'yyyy-MM-dd', title, color?, data }]
calendarActions = [{ key: 'edit', icon: 'edit', labelKey: 'common.edit' }, { key: 'delete', icon: 'delete', labelKey: 'common.delete' }];` },
  ] },

  // ---------------------------------------------------------------- primary entry
  { id: 'theme', title: 'Theme service', entry: 'core', file: 'src/lib/theme/theme.service.ts', demos: [
    { t: 'Light / dark, persisted', html: `
<ui-shared-segmented [options]="[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]"
                     [value]="theme.theme()" (valueChange)="theme.set($any($event))" />
<ui-shared-button icon="contrast" label="Toggle" (click)="theme.toggle()" />
<p class="docs-out">&lt;html data-theme="{{ theme.theme() }}"&gt;</p>`, ts: `theme = inject(UiThemeService);` },
  ] },
  { id: 'pipes', title: 'Pipes and helpers', entry: 'core', demos: [
    { t: 'uiTranslate and uiMoney', html: `
<p>{{ 'common.save' | uiTranslate }} · {{ 'demo.unknownKey' | uiTranslate }}</p>
<p>{{ 1234.5 | uiMoney }} · {{ 1234.5 | uiMoney:'USD' }} · {{ 1234.5 | uiMoney:null }}</p>`, ts: `
// app.config.ts: labels through the app's own i18n (defaults: UI_DEFAULT_TEXTS, else the key)
{ provide: UI_TRANSLATE, useFactory: () => { const i18n = inject(I18nService); return (k: string) => i18n.t(k); } }` },
    { t: 'firstError and passwordStrength', html: `
<p>firstError(touchedName) = {{ firstError(touchedName) }} → {{ firstError(touchedName)! | uiTranslate }}</p>
@for (p of ['abc', 'Summer2026x', 'C1imb!ng-Kalymnos']; track p) {
  <p>passwordStrength('{{ p }}') = {{ passwordStrength(p) }}</p>
}` },
    { t: 'SelectOption text', html: `
@for (o of plans; track o.value) { <p>{{ o | uiOptionText }}</p> }` },
  ] },
];
