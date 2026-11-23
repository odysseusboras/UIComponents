import { Injectable, InjectionToken, inject } from '@angular/core';
import { CanActivateFn, Routes, createUrlTreeFromSnapshot } from '@angular/router';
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
 * Every navigation first asks the backend if it is up; when it isn't, the user lands on the server-down page and is
 * sent back once it recovers. The redirect tree is built from the snapshot: this guard also runs for the initial
 * navigation, while the Router itself is still being constructed.
 */
export const uiHealthGuard: CanActivateFn = (route, state) => inject(UiHealthService).check().pipe(
  map(ok => ok || createUrlTreeFromSnapshot(route.root, ['/', UI_SERVER_DOWN_PATH], { returnUrl: state.url })),
);

/** Attaches the guard to a route tree: parents guard their children, leaves guard themselves. */
export function withUiHealthGuard(routes: Routes): Routes {
  return routes.map(r => {
    if (r.path === UI_SERVER_DOWN_PATH || r.redirectTo !== undefined) return r;
    if (r.children) return { ...r, canActivateChild: [uiHealthGuard, ...(r.canActivateChild ?? [])], children: withUiHealthGuard(r.children) };
    return { ...r, canActivate: [uiHealthGuard, ...(r.canActivate ?? [])] };
  });
}
