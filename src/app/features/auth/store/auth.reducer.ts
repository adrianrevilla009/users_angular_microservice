import { createReducer, on } from '@ngrx/store';
import { User } from '../../../core/models';
import { AuthActions } from './auth.actions';

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

export const authReducer = createReducer(
  initialState,
  on(AuthActions.login, (state) => ({ ...state, isLoading: true, error: null })),
  on(AuthActions.loginSuccess, (state, { tokens, user }) => ({
    ...state,
    isLoading: false,
    isAuthenticated: true,
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    user,
    error: null,
  })),
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
  })),
  on(AuthActions.register, (state) => ({ ...state, isLoading: true, error: null })),
  on(AuthActions.registerSuccess, (state) => ({ ...state, isLoading: false })),
  on(AuthActions.registerFailure, (state, { error }) => ({ ...state, isLoading: false, error })),
  on(AuthActions.logoutSuccess, () => initialState),
  on(AuthActions.restoreSessionSuccess, (state, { user }) => ({
    ...state,
    user,
    isAuthenticated: true,
  })),
  on(AuthActions.restoreSessionFailure, () => initialState),
  on(AuthActions.refreshTokenSuccess, (state, { tokens }) => ({
    ...state,
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  })),
  on(AuthActions.loadCurrentUserSuccess, (state, { user }) => ({
    ...state,
    user,
  })),
);
