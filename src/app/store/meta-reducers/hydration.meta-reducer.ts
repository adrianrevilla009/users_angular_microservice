import { ActionReducer, Action } from '@ngrx/store';
import { AppState } from '../index';

const STATE_KEY = 'app_state';

export function hydrationMetaReducer(
  reducer: ActionReducer<AppState>,
): ActionReducer<AppState> {
  return (state, action: Action) => {
    if (action.type === '@ngrx/store/init') {
      try {
        const stored = localStorage.getItem(STATE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          // Only rehydrate safe slices (not UI state)
          return reducer({ ...state, auth: parsed.auth }, action);
        }
      } catch {
        localStorage.removeItem(STATE_KEY);
      }
    }

    const nextState = reducer(state, action);

    try {
      // Only persist auth slice
      localStorage.setItem(STATE_KEY, JSON.stringify({ auth: nextState.auth }));
    } catch {
      // Ignore storage errors
    }

    return nextState;
  };
}
