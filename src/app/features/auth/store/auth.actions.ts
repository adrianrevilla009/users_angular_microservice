import { createActionGroup, props, emptyProps } from '@ngrx/store';
import { LoginRequest, RegisterRequest, TokenPair, User } from '../../../core/models';

export const AuthActions = createActionGroup({
  source: 'Auth',
  events: {
    // Login
    Login: props<{ credentials: LoginRequest }>(),
    'Login Success': props<{ tokens: TokenPair; user: User }>(),
    'Login Failure': props<{ error: string }>(),

    // Register
    Register: props<{ data: RegisterRequest }>(),
    'Register Success': emptyProps(),
    'Register Failure': props<{ error: string }>(),

    // Logout
    Logout: emptyProps(),
    'Logout Success': emptyProps(),

    // Restore session
    'Restore Session': emptyProps(),
    'Restore Session Success': props<{ user: User }>(),
    'Restore Session Failure': emptyProps(),

    // Refresh token
    'Refresh Token': emptyProps(),
    'Refresh Token Success': props<{ tokens: TokenPair }>(),
    'Refresh Token Failure': emptyProps(),

    // Load current user
    'Load Current User': emptyProps(),
    'Load Current User Success': props<{ user: User }>(),
    'Load Current User Failure': props<{ error: string }>(),
  },
});
