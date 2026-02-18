// users.actions.ts
import { createActionGroup, props, emptyProps } from '@ngrx/store';
import { User, PaginatedResponse } from '../../../core/models';

export const UsersActions = createActionGroup({
  source: 'Users',
  events: {
    'Load Users': props<{ page?: number; limit?: number }>(),
    'Load Users Success': props<{ result: PaginatedResponse<User> }>(),
    'Load Users Failure': props<{ error: string }>(),

    'Load User': props<{ id: string }>(),
    'Load User Success': props<{ user: User }>(),
    'Load User Failure': props<{ error: string }>(),

    'Create User': props<{ data: { name: string; email: string; password: string } }>(),
    'Create User Success': props<{ userId: string }>(),
    'Create User Failure': props<{ error: string }>(),

    'Update User': props<{ id: string; data: { name: string; email: string } }>(),
    'Update User Success': props<{ user: User }>(),
    'Update User Failure': props<{ error: string }>(),

    'Delete User': props<{ id: string }>(),
    'Delete User Success': props<{ id: string }>(),
    'Delete User Failure': props<{ error: string }>(),

    'Select User': props<{ id: string | null }>(),
  },
});
