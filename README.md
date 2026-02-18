# Angular Enterprise Frontend

Production-ready Angular 17 application with NgRx state management, Material Design, standalone components, lazy loading, and all enterprise patterns.

## 🏗 Architecture

```
src/app/
├── app.config.ts              # Standalone app configuration
├── app.routes.ts              # Lazy-loaded routes
├── app.component.ts           # Root component
├── core/
│   ├── guards/                # Auth, Role, NoAuth guards
│   ├── interceptors/          # Auth, Error, Logging interceptors
│   └── models/                # TypeScript interfaces
├── features/
│   ├── auth/
│   │   ├── components/        # Login, Register (standalone)
│   │   ├── services/          # AuthService (HttpClient)
│   │   └── store/             # NgRx: Actions, Reducer, Selectors, Effects
│   ├── users/
│   │   ├── components/        # UsersListComponent, UserFormComponent
│   │   ├── services/          # UsersService
│   │   └── store/             # NgRx Entity adapter + full store slice
│   ├── dashboard/             # Dashboard page
│   └── profile/               # Profile management
├── shared/
│   ├── components/            # NotFoundComponent, reusables
│   └── pipes/                 # TruncatePipe, CapitalizePipe
└── store/
    ├── index.ts               # Root AppState
    ├── ui/                    # UI reducer (loading, errors, notifications)
    └── meta-reducers/         # Hydration (persist to localStorage), Logger
```

## 🔑 Key Patterns & Features

| Category | Technologies |
|----------|-------------|
| **Framework** | Angular 17 (standalone components) |
| **State** | NgRx Store, Effects, Entity, Router-Store, DevTools |
| **UI** | Angular Material + CDK |
| **Auth** | JWT with token refresh, route guards |
| **HTTP** | HttpClient with functional interceptors (v15+ style) |
| **Patterns** | Smart/dumb components, CQRS-style store |
| **Routing** | Lazy loading, component inputs, preloading |
| **Meta-Reducers** | State hydration (localStorage), action logger |
| **Entity Adapter** | NgRx Entity for normalized user state |
| **TypeScript** | Strict mode, path aliases |

## 🚀 Quick Start

```bash
npm install
npm start
# Opens on http://localhost:4200
```

## 🏛 NgRx Store Structure

```
AppState
├── auth      → AuthState (user, tokens, isAuthenticated)
├── users     → UsersState (NgRx Entity + pagination)
├── ui        → UiState (isLoading, globalError, notifications)
└── router    → RouterReducerState
```

## 🔐 Security Features

- JWT token auto-attached via `authInterceptor`
- 401 responses → auto logout + redirect
- Route protection with `authGuard` and `roleGuard`
- State persistence only for auth slice (hydration meta-reducer)

## 🧪 Testing

```bash
npm test                # Karma unit tests
npm run test:coverage   # With coverage report
```
