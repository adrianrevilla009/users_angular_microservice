import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AuthState>('auth');

export const selectCurrentUser = createSelector(selectAuthState, (state) => state.user);
export const selectIsAuthenticated = createSelector(selectAuthState, (state) => state.isAuthenticated);
export const selectAccessToken = createSelector(selectAuthState, (state) => state.accessToken);
export const selectRefreshToken = createSelector(selectAuthState, (state) => state.refreshToken);
export const selectAuthIsLoading = createSelector(selectAuthState, (state) => state.isLoading);
export const selectAuthError = createSelector(selectAuthState, (state) => state.error);
export const selectCurrentUserRoles = createSelector(selectCurrentUser, (user) => user?.roles ?? []);
export const selectIsAdmin = createSelector(
  selectCurrentUserRoles,
  (roles) => roles.includes('admin'),
);
