import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UsersState, selectAll, selectEntities } from './users.reducer';

const selectUsersState = createFeatureSelector<UsersState>('users');

export const selectAllUsers = createSelector(selectUsersState, selectAll);
export const selectUserEntities = createSelector(selectUsersState, selectEntities);
export const selectUsersIsLoading = createSelector(selectUsersState, (s) => s.isLoading);
export const selectUsersError = createSelector(selectUsersState, (s) => s.error);
export const selectUsersPagination = createSelector(selectUsersState, (s) => ({
  total: s.total, page: s.page, limit: s.limit, totalPages: s.totalPages,
}));
export const selectSelectedUserId = createSelector(selectUsersState, (s) => s.selectedUserId);
export const selectSelectedUser = createSelector(
  selectUserEntities,
  selectSelectedUserId,
  (entities, id) => (id ? entities[id] : null),
);
