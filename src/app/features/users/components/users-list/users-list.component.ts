import { Component, OnInit } from '@angular/core';
import { AsyncPipe, NgFor, NgIf, DatePipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';
import { AppState } from '../../../store';
import { UsersActions } from '../store/users.actions';
import { selectAllUsers, selectUsersIsLoading, selectUsersPagination } from '../store/users.selectors';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [
    AsyncPipe, NgFor, NgIf, DatePipe, RouterLink,
    MatTableModule, MatPaginatorModule, MatButtonModule,
    MatIconModule, MatProgressSpinnerModule, MatChipsModule, MatDialogModule,
  ],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h2>User Management</h2>
        <button mat-raised-button color="primary" routerLink="create">
          <mat-icon>add</mat-icon>
          Add User
        </button>
      </div>

      <div class="loading-container" *ngIf="isLoading$ | async">
        <mat-spinner></mat-spinner>
      </div>

      <ng-container *ngIf="!(isLoading$ | async)">
        <table mat-table [dataSource]="(users$ | async) || []" class="mat-elevation-z2">
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef>Name</th>
            <td mat-cell *matCellDef="let user">{{ user.name }}</td>
          </ng-container>

          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef>Email</th>
            <td mat-cell *matCellDef="let user">{{ user.email }}</td>
          </ng-container>

          <ng-container matColumnDef="roles">
            <th mat-header-cell *matHeaderCellDef>Roles</th>
            <td mat-cell *matCellDef="let user">
              <mat-chip *ngFor="let role of user.roles" [class]="'role-' + role">{{ role }}</mat-chip>
            </td>
          </ng-container>

          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Status</th>
            <td mat-cell *matCellDef="let user">
              <span [class]="user.isActive ? 'status-active' : 'status-inactive'">
                {{ user.isActive ? 'Active' : 'Inactive' }}
              </span>
            </td>
          </ng-container>

          <ng-container matColumnDef="createdAt">
            <th mat-header-cell *matHeaderCellDef>Created</th>
            <td mat-cell *matCellDef="let user">{{ user.createdAt | date:'mediumDate' }}</td>
          </ng-container>

          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let user">
              <button mat-icon-button color="primary" [routerLink]="[user.id]">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button color="warn" (click)="deleteUser(user.id)">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>

        <mat-paginator
          *ngIf="pagination$ | async as pagination"
          [length]="pagination.total"
          [pageSize]="pagination.limit"
          [pageIndex]="pagination.page - 1"
          [pageSizeOptions]="[5, 10, 25, 50]"
          (page)="onPageChange($event)"
        ></mat-paginator>
      </ng-container>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .loading-container { display: flex; justify-content: center; padding: 3rem; }
    table { width: 100%; }
    .status-active { color: #4caf50; font-weight: 500; }
    .status-inactive { color: #f44336; font-weight: 500; }
    mat-chip { font-size: 0.75rem; }
  `]
})
export class UsersListComponent implements OnInit {
  displayedColumns = ['name', 'email', 'roles', 'status', 'createdAt', 'actions'];
  users$ = this.store.select(selectAllUsers);
  isLoading$ = this.store.select(selectUsersIsLoading);
  pagination$ = this.store.select(selectUsersPagination);

  constructor(private readonly store: Store<AppState>) {}

  ngOnInit(): void {
    this.store.dispatch(UsersActions.loadUsers({}));
  }

  onPageChange(event: PageEvent): void {
    this.store.dispatch(UsersActions.loadUsers({ page: event.pageIndex + 1, limit: event.pageSize }));
  }

  deleteUser(id: string): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.store.dispatch(UsersActions.deleteUser({ id }));
    }
  }
}
