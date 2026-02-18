import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { isDevMode } from '@angular/core';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  if (!isDevMode()) return next(req);

  const start = Date.now();
  console.log(`[HTTP] → ${req.method} ${req.url}`);

  return next(req).pipe(
    tap({
      next: (event: any) => {
        if (event.status !== undefined) {
          console.log(`[HTTP] ← ${req.method} ${req.url} ${event.status} [${Date.now() - start}ms]`);
        }
      },
      error: (error) => {
        console.error(`[HTTP] ✗ ${req.method} ${req.url} ${error.status} [${Date.now() - start}ms]`);
      },
    }),
  );
};
