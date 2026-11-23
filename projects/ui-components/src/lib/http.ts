import { HttpContextToken } from '@angular/common/http';

/**
 * Set on a request whose caller shows the outcome itself: an app's error interceptor checks it
 * (`req.context.get(UI_HTTP_SILENT)`) and raises no toast. The grid export sets it, since its error body arrives as a Blob.
 */
export const UI_HTTP_SILENT = new HttpContextToken<boolean>(() => false);
