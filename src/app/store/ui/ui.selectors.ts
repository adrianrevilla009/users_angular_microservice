import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UiState } from './ui.reducer';

const selectUiState = createFeatureSelector<UiState>('ui');

export const selectIsLoading = createSelector(selectUiState, (state) => state.isLoading);
export const selectGlobalError = createSelector(selectUiState, (state) => state.globalError);
export const selectNotifications = createSelector(selectUiState, (state) => state.notifications);
