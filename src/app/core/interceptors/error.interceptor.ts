import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { AppState } from '../../store';
import { AuthActions } from '../../features/auth/store/auth.actions';
import { UiActions } from '../../store/ui/ui.actions';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(Store<AppState>);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          store.dispatch(AuthActions.logout());
          router.navigate(['/auth/login']);
          break;
        case 403:
          router.navigate(['/forbidden']);
          break;
        case 0:
          store.dispatch(UiActions.setGlobalError({ error: 'Network error. Please check your connection.' }));
          break;
        default:
          if (error.status >= 500) {
            store.dispatch(UiActions.setGlobalError({ error: 'Server error. Please try again later.' }));
          }
      }
      return throwError(() => error);
    }),
  );
};
