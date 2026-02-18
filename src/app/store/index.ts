import { ActionReducerMap, MetaReducer } from '@ngrx/store';
import { routerReducer, RouterReducerState } from '@ngrx/router-store';
import { isDevMode } from '@angular/core';
import { authReducer, AuthState } from '../features/auth/store/auth.reducer';
import { usersReducer, UsersState } from '../features/users/store/users.reducer';
import { uiReducer, UiState } from './ui/ui.reducer';
import { hydrationMetaReducer } from './meta-reducers/hydration.meta-reducer';
import { loggerMetaReducer } from './meta-reducers/logger.meta-reducer';

export interface AppState {
  auth: AuthState;
  users: UsersState;
  ui: UiState;
  router: RouterReducerState;
}

export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  users: usersReducer,
  ui: uiReducer,
  router: routerReducer,
};

export const metaReducers: MetaReducer<AppState>[] = isDevMode()
  ? [hydrationMetaReducer, loggerMetaReducer]
  : [hydrationMetaReducer];
