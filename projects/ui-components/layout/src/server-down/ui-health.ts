import { Location } from '@angular/common';
import { Injectable, InjectionToken, inject } from '@angular/core';
import { CanActivateFn, CanDeactivateFn, Routes, createUrlTreeFromSnapshot } from '@angular/router';
import { Observable, from, of } from 'rxjs';
import { catchError, map, shareReplay, tap } from 'rxjs/operators';

/** The backend's liveness URL (200 = up), e.g. `${apiBaseUrl}/health`. Required by `withUiHealthGuard`. */
export const UI_HEALTH_URL = new InjectionToken<string>('UI_HEALTH_URL');

/** The path of the "server down" page in the app's routes. */
export const UI_SERVER_DOWN_PATH = 'server-down';

/**
 * Backend liveness through `fetch`, not HttpClient: the probe runs inside route guards, where the interceptor chain
 * (which injects the Router) would be a DI cycle. A positive answer is reused for 15 s so route changes don't hammer it.
 */
@Injectable({ providedIn: 'root' })
export class UiHealthService {
  private url = inject(UI_HEALTH_URL);
  private lastOkAt = 0;
  private inFlight: Observable<boolean> | null = null;

  /** True when the URL answered 200; false on any failure (network, 5xx, timeout). */
  check(): Observable<boolean> {
    if (Date.now() - this.lastOkAt < 15_000) return of(true);
    if (this.inFlight) return this.inFlight;
    this.inFlight = from(fetch(this.url, { cache: 'no-store', signal: AbortSignal.timeout(8_000) })).pipe(
      map(r => r.ok),
      catchError(() => of(false)),
      tap(ok => { if (ok) this.lastOkAt = Date.now(); this.inFlight = null; }),
      shareReplay(1),
    );
    return this.inFlight;
  }
}

/**
 * Every navigation first asks the backend if it is up; when it isn't, the user lands on the server-down page and the
 * wanted page is loaded afresh once it recovers. The redirect tree is built from the snapshot: this guard also runs for the initial
 * navigation, while the Router itself is still being constructed.
 */
export const uiHealthGuard: CanActivateFn = (route, state) => inject(UiHealthService).check().pipe(
  map(ok => ok || createUrlTreeFromSnapshot(route.root, ['/', UI_SERVER_DOWN_PATH], { returnUrl: state.url })),
);

/**
 * Leaving the server-down page loads the wanted page afresh instead of routing to it. What an app reads once at start
 * (its initializers: settings, branding, the signed-in user) failed while the server was unreachable, so routing on
 * would show a shell that was never set up. A fresh load runs the start-up against a live server.
 * With hash location the new URL differs only in its fragment, which the browser does not load: reload explicitly.
 * A URL that starts with two slashes would be read as another host (`returnUrl=///other.site`): one slash is kept.
 */
const uiReloadAfterServerDown: CanDeactivateFn<unknown> = (_component, _current, _currentState, next) => {
  const url = inject(Location).prepareExternalUrl(next.url).replace(/^\/{2,}/, '/');
  location.assign(url);
  if (url.startsWith('#')) location.reload();
  return false;
};

/**
 * Attaches the guard to a route tree: parents guard their children, leaves guard themselves. The server-down route
 * is not guarded; leaving it loads the wanted page afresh (a full page load), so it must be one of these routes.
 */
export function withUiHealthGuard(routes: Routes): Routes {
  return routes.map(r => {
    if (r.path === UI_SERVER_DOWN_PATH) return { ...r, canDeactivate: [uiReloadAfterServerDown, ...(r.canDeactivate ?? [])] };
    if (r.redirectTo !== undefined) return r;
    if (r.children) return { ...r, canActivateChild: [uiHealthGuard, ...(r.canActivateChild ?? [])], children: withUiHealthGuard(r.children) };
    return { ...r, canActivate: [uiHealthGuard, ...(r.canActivate ?? [])] };
  });
}
