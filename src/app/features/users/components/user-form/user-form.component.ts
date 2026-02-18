import { Component, OnInit, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AsyncPipe, NgIf } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { AppState } from '../../../../store';
import { UsersActions } from '../../store/users.actions';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, AsyncPipe, NgIf, RouterLink,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatCardModule,
  ],
  template: `
    <div class="form-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>{{ id ? 'Edit User' : 'Create User' }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="userForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Name</mat-label>
              <input matInput formControlName="name" />
              <mat-error>Name is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email" />
              <mat-error>Valid email required</mat-error>
            </mat-form-field>

            <mat-form-field *ngIf="!id" appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput formControlName="password" type="password" />
              <mat-error>Password must be at least 8 characters</mat-error>
            </mat-form-field>

            <div class="actions">
              <button mat-button type="button" routerLink="/users">Cancel</button>
              <button mat-raised-button color="primary" type="submit" [disabled]="userForm.invalid">
                {{ id ? 'Save Changes' : 'Create User' }}
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .form-container { padding: 2rem; display: flex; justify-content: center; }
    mat-card { width: 100%; max-width: 600px; }
    .full-width { width: 100%; margin-bottom: 1rem; }
    .actions { display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem; }
  `]
})
export class UserFormComponent implements OnInit {
  @Input() id?: string;

  userForm: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly store: Store<AppState>,
    private readonly router: Router,
  ) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(8)]],
    });
  }

  ngOnInit(): void {
    if (this.id) {
      this.store.dispatch(UsersActions.loadUser({ id: this.id }));
      // In a real app, subscribe to the selected user and patch the form
    }
    if (!this.id) {
      this.userForm.get('password')?.addValidators(Validators.required);
    }
  }

  onSubmit(): void {
    if (this.userForm.invalid) return;
    const { name, email, password } = this.userForm.value;

    if (this.id) {
      this.store.dispatch(UsersActions.updateUser({ id: this.id, data: { name, email } }));
    } else {
      this.store.dispatch(UsersActions.createUser({ data: { name, email, password } }));
    }

    this.router.navigate(['/users']);
  }
}
