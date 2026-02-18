import { createActionGroup, props, emptyProps } from '@ngrx/store';

export const UiActions = createActionGroup({
  source: 'UI',
  events: {
    'Set Loading': props<{ isLoading: boolean }>(),
    'Set Global Error': props<{ error: string }>(),
    'Clear Global Error': emptyProps(),
    'Add Notification': props<{ notification: { id: string; type: 'success' | 'error' | 'info' | 'warning'; message: string } }>(),
    'Remove Notification': props<{ id: string }>(),
  },
});
