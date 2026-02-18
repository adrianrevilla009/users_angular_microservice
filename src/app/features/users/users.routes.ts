import { Routes } from '@angular/router';

export const usersRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/users-list/users-list.component').then((m) => m.UsersListComponent),
    title: 'Users',
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./components/user-form/user-form.component').then((m) => m.UserFormComponent),
    title: 'Create User',
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./components/user-form/user-form.component').then((m) => m.UserFormComponent),
    title: 'Edit User',
  },
];
