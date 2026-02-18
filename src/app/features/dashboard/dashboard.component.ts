import { Component } from '@angular/core';
import { AsyncPipe, NgIf } from '@angular/common';
import { Store } from '@ngrx/store';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AppState } from '../../store';
import { selectCurrentUser, selectIsAdmin } from '../auth/store/auth.selectors';
import { AuthActions } from '../auth/store/auth.actions';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AsyncPipe, NgIf, RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="dashboard">
      <header class="dashboard-header">
        <h1>Welcome, {{ (user$ | async)?.name }} 👋</h1>
        <button mat-stroked-button (click)="logout()">
          <mat-icon>logout</mat-icon>
          Logout
        </button>
      </header>

      <div class="cards-grid">
        <mat-card class="stat-card">
          <mat-card-header>
            <mat-icon mat-card-avatar color="primary">people</mat-icon>
            <mat-card-title>Users</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p>Manage application users</p>
          </mat-card-content>
          <mat-card-actions *ngIf="isAdmin$ | async">
            <button mat-button routerLink="/users">View All</button>
          </mat-card-actions>
        </mat-card>

        <mat-card class="stat-card">
          <mat-card-header>
            <mat-icon mat-card-avatar color="accent">person</mat-icon>
            <mat-card-title>Profile</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p>Manage your account settings</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-button routerLink="/profile">Edit Profile</button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { padding: 2rem; }
    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .stat-card { cursor: pointer; transition: transform 0.2s; }
    .stat-card:hover { transform: translateY(-4px); }
  `]
})
export class DashboardComponent {
  user$ = this.store.select(selectCurrentUser);
  isAdmin$ = this.store.select(selectIsAdmin);

  constructor(private readonly store: Store<AppState>) {}

  logout(): void {
    this.store.dispatch(AuthActions.logout());
  }
}
