import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { AppState } from '../../store';
import { selectIsAuthenticated, selectCurrentUserRoles } from '../../features/auth/store/auth.selectors';

export const noAuthGuard: CanActivateFn = () => {
  const store = inject(Store<AppState>);
  const router = inject(Router);

  return store.select(selectIsAuthenticated).pipe(
    take(1),
    map((isAuthenticated) => {
      if (!isAuthenticated) return true;
      router.navigate(['/dashboard']);
      return false;
    }),
  );
};
