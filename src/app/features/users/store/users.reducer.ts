import { createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { User } from '../../../core/models';
import { UsersActions } from './users.actions';

export interface UsersState extends EntityState<User> {
  selectedUserId: string | null;
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const adapter: EntityAdapter<User> = createEntityAdapter<User>({
  selectId: (user: User) => user.id,
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

const initialState: UsersState = adapter.getInitialState({
  selectedUserId: null,
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
});

export const usersReducer = createReducer(
  initialState,
  on(UsersActions.loadUsers, (state) => ({ ...state, isLoading: true, error: null })),
  on(UsersActions.loadUsersSuccess, (state, { result }) =>
    adapter.setAll(result.items, {
      ...state,
      isLoading: false,
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    }),
  ),
  on(UsersActions.loadUsersFailure, (state, { error }) => ({ ...state, isLoading: false, error })),
  on(UsersActions.loadUserSuccess, (state, { user }) => adapter.upsertOne(user, state)),
  on(UsersActions.createUserSuccess, (state) => ({ ...state, isLoading: false })),
  on(UsersActions.updateUserSuccess, (state, { user }) => adapter.updateOne({ id: user.id, changes: user }, state)),
  on(UsersActions.deleteUserSuccess, (state, { id }) => adapter.removeOne(id, state)),
  on(UsersActions.selectUser, (state, { id }) => ({ ...state, selectedUserId: id })),
);

export const { selectAll, selectEntities, selectIds, selectTotal } = adapter.getSelectors();
