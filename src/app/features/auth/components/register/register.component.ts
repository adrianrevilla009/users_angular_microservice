import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AsyncPipe, NgIf } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthActions } from '../../store/auth.actions';
import { selectAuthIsLoading, selectAuthError } from '../../store/auth.selectors';
import { AppState } from '../../../../store';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule, RouterLink, AsyncPipe, NgIf,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatProgressSpinnerModule,
  ],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h1>Create Account</h1>
        <p class="subtitle">Join us today</p>

        <div class="error-banner" *ngIf="error$ | async as error">{{ error }}</div>

        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Full Name</mat-label>
            <input matInput formControlName="name" />
            <mat-error *ngIf="registerForm.get('name')?.invalid">Name is required</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Email</mat-label>
            <input matInput formControlName="email" type="email" />
            <mat-error>Valid email required</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Password</mat-label>
            <input matInput formControlName="password" type="password" />
            <mat-error>Password must be at least 8 characters</mat-error>
          </mat-form-field>

          <button
            mat-raised-button color="primary" type="submit"
            class="full-width submit-btn"
            [disabled]="registerForm.invalid || (isLoading$ | async)"
          >
            <mat-spinner diameter="20" *ngIf="isLoading$ | async"></mat-spinner>
            <span *ngIf="!(isLoading$ | async)">Create Account</span>
          </button>
        </form>

        <p class="login-link">Already have an account? <a routerLink="/auth/login">Sign In</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { display:flex;align-items:center;justify-content:center;min-height:100vh;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%); }
    .auth-card { background:white;padding:2rem;border-radius:12px;width:100%;max-width:400px;box-shadow:0 20px 60px rgba(0,0,0,0.2); }
    h1 { margin:0 0 0.25rem;color:#333; }
    .subtitle { color:#888;margin-bottom:1.5rem; }
    .full-width { width:100%;margin-bottom:1rem; }
    .submit-btn { height:48px;margin-top:0.5rem; }
    .error-banner { background:#ffebee;color:#c62828;padding:0.75rem 1rem;border-radius:8px;margin-bottom:1rem;font-size:0.875rem; }
    .login-link { text-align:center;margin-top:1rem;color:#666; }
    .login-link a { color:#6c63ff;text-decoration:none;font-weight:500; }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading$ = this.store.select(selectAuthIsLoading);
  error$ = this.store.select(selectAuthError);

  constructor(private readonly fb: FormBuilder, private readonly store: Store<AppState>) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.store.dispatch(AuthActions.register({ data: this.registerForm.value }));
    }
  }
}
