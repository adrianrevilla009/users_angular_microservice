import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { AppState } from '../../store';
import { selectCurrentUserRoles } from '../../features/auth/store/auth.selectors';
import { Role } from '../models';

export const roleGuard = (requiredRoles: Role[]): CanActivateFn => () => {
  const store = inject(Store<AppState>);
  const router = inject(Router);

  return store.select(selectCurrentUserRoles).pipe(
    take(1),
    map((userRoles) => {
      const hasRole = requiredRoles.some((role) => userRoles?.includes(role));
      if (hasRole) return true;
      router.navigate(['/forbidden']);
      return false;
    }),
  );
};
