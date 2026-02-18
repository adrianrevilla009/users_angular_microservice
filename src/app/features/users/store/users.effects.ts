import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { UsersActions } from './users.actions';
import { UsersService } from '../services/users.service';

@Injectable()
export class UsersEffects {
  private readonly actions$ = inject(Actions);
  private readonly usersService = inject(UsersService);

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.loadUsers),
      switchMap(({ page = 1, limit = 10 }) =>
        this.usersService.getUsers(page, limit).pipe(
          map((result) => UsersActions.loadUsersSuccess({ result })),
          catchError((error) =>
            of(UsersActions.loadUsersFailure({ error: error.error?.message || 'Failed to load users' })),
          ),
        ),
      ),
    ),
  );

  loadUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.loadUser),
      switchMap(({ id }) =>
        this.usersService.getUser(id).pipe(
          map((user) => UsersActions.loadUserSuccess({ user })),
          catchError((error) =>
            of(UsersActions.loadUserFailure({ error: error.error?.message || 'Failed to load user' })),
          ),
        ),
      ),
    ),
  );

  createUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.createUser),
      switchMap(({ data }) =>
        this.usersService.createUser(data).pipe(
          map(({ id }) => UsersActions.createUserSuccess({ userId: id })),
          catchError((error) =>
            of(UsersActions.createUserFailure({ error: error.error?.message || 'Failed to create user' })),
          ),
        ),
      ),
    ),
  );

  updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.updateUser),
      switchMap(({ id, data }) =>
        this.usersService.updateUser(id, data).pipe(
          switchMap(() => this.usersService.getUser(id)),
          map((user) => UsersActions.updateUserSuccess({ user })),
          catchError((error) =>
            of(UsersActions.updateUserFailure({ error: error.error?.message || 'Failed to update user' })),
          ),
        ),
      ),
    ),
  );

  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.deleteUser),
      switchMap(({ id }) =>
        this.usersService.deleteUser(id).pipe(
          map(() => UsersActions.deleteUserSuccess({ id })),
          catchError((error) =>
            of(UsersActions.deleteUserFailure({ error: error.error?.message || 'Failed to delete user' })),
          ),
        ),
      ),
    ),
  );
}
