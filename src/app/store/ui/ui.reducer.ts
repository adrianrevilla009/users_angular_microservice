import { createReducer, on, createFeatureSelector, createSelector } from '@ngrx/store';
import { UiActions } from './ui.actions';

export interface UiState {
  isLoading: boolean;
  globalError: string | null;
  notifications: Notification[];
}

interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

const initialState: UiState = {
  isLoading: false,
  globalError: null,
  notifications: [],
};

export const uiReducer = createReducer(
  initialState,
  on(UiActions.setLoading, (state, { isLoading }) => ({ ...state, isLoading })),
  on(UiActions.setGlobalError, (state, { error }) => ({ ...state, globalError: error })),
  on(UiActions.clearGlobalError, (state) => ({ ...state, globalError: null })),
  on(UiActions.addNotification, (state, { notification }) => ({
    ...state,
    notifications: [...state.notifications, notification],
  })),
  on(UiActions.removeNotification, (state, { id }) => ({
    ...state,
    notifications: state.notifications.filter((n) => n.id !== id),
  })),
);
