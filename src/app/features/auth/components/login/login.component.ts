import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AsyncPipe, NgIf } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { AuthActions } from '../../store/auth.actions';
import { selectAuthIsLoading, selectAuthError } from '../../store/auth.selectors';
import { AppState } from '../../../../store';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule, RouterLink, AsyncPipe, NgIf,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatProgressSpinnerModule, MatIconModule,
  ],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h1>Sign In</h1>
        <p class="subtitle">Welcome back</p>

        <div class="error-banner" *ngIf="error$ | async as error">
          {{ error }}
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Email</mat-label>
            <input matInput formControlName="email" type="email" autocomplete="email" />
            <mat-icon matSuffix>email</mat-icon>
            <mat-error *ngIf="loginForm.get('email')?.hasError('required')">Email is required</mat-error>
            <mat-error *ngIf="loginForm.get('email')?.hasError('email')">Invalid email format</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Password</mat-label>
            <input
              matInput
              formControlName="password"
              [type]="hidePassword ? 'password' : 'text'"
              autocomplete="current-password"
            />
            <button mat-icon-button matSuffix type="button" (click)="hidePassword = !hidePassword">
              <mat-icon>{{ hidePassword ? 'visibility_off' : 'visibility' }}</mat-icon>
            </button>
            <mat-error *ngIf="loginForm.get('password')?.hasError('required')">Password is required</mat-error>
          </mat-form-field>

          <button
            mat-raised-button
            color="primary"
            type="submit"
            class="full-width submit-btn"
            [disabled]="loginForm.invalid || (isLoading$ | async)"
          >
            <mat-spinner diameter="20" *ngIf="isLoading$ | async"></mat-spinner>
            <span *ngIf="!(isLoading$ | async)">Sign In</span>
          </button>
        </form>

        <p class="register-link">
          Don't have an account? <a routerLink="/auth/register">Register</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .auth-card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      width: 100%;
      max-width: 400px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
    }
    h1 { margin: 0 0 0.25rem; color: #333; }
    .subtitle { color: #888; margin-bottom: 1.5rem; }
    .full-width { width: 100%; margin-bottom: 1rem; }
    .submit-btn { height: 48px; margin-top: 0.5rem; }
    .error-banner {
      background: #ffebee;
      color: #c62828;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      font-size: 0.875rem;
    }
    .register-link { text-align: center; margin-top: 1rem; color: #666; }
    .register-link a { color: #6c63ff; text-decoration: none; font-weight: 500; }
  `]
})
export class LoginComponent {
  loginForm: FormGroup;
  hidePassword = true;

  isLoading$ = this.store.select(selectAuthIsLoading);
  error$ = this.store.select(selectAuthError);

  constructor(
    private readonly fb: FormBuilder,
    private readonly store: Store<AppState>,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.store.dispatch(AuthActions.login({ credentials: this.loginForm.value }));
    }
  }
}
