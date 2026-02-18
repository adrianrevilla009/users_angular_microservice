import { Component } from '@angular/core';
import { AsyncPipe, NgIf } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AppState } from '../../store';
import { selectCurrentUser } from '../auth/store/auth.selectors';
import { UsersService } from '../users/services/users.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    AsyncPipe, NgIf, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatCardModule, MatSnackBarModule,
  ],
  template: `
    <div class="profile-container">
      <mat-card class="profile-card">
        <mat-card-header>
          <mat-card-title>My Profile</mat-card-title>
          <mat-card-subtitle>Manage your account information</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="profileForm" (ngSubmit)="onSave()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Name</mat-label>
              <input matInput formControlName="name" />
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email" />
            </mat-form-field>

            <button mat-raised-button color="primary" type="submit" [disabled]="profileForm.invalid">
              Save Changes
            </button>
          </form>

          <hr style="margin: 2rem 0;" />

          <h3>Change Password</h3>
          <form [formGroup]="passwordForm" (ngSubmit)="onChangePassword()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Current Password</mat-label>
              <input matInput formControlName="currentPassword" type="password" />
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>New Password</mat-label>
              <input matInput formControlName="newPassword" type="password" />
            </mat-form-field>

            <button mat-stroked-button color="accent" type="submit" [disabled]="passwordForm.invalid">
              Change Password
            </button>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .profile-container { padding: 2rem; display: flex; justify-content: center; }
    .profile-card { width: 100%; max-width: 600px; }
    .full-width { width: 100%; margin-bottom: 1rem; }
  `]
})
export class ProfileComponent {
  profileForm: FormGroup;
  passwordForm: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly store: Store<AppState>,
    private readonly usersService: UsersService,
    private readonly snackBar: MatSnackBar,
  ) {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
    });

    this.store.select(selectCurrentUser).subscribe((user) => {
      if (user) {
        this.profileForm.patchValue({ name: user.name, email: user.email });
      }
    });
  }

  onSave(): void {
    // Dispatch update action in real implementation
    this.snackBar.open('Profile updated successfully', 'Close', { duration: 3000 });
  }

  onChangePassword(): void {
    // Dispatch change password action in real implementation
    this.snackBar.open('Password changed successfully', 'Close', { duration: 3000 });
    this.passwordForm.reset();
  }
}
