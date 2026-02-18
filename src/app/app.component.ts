import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { AsyncPipe, NgIf } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AppState } from './store';
import { selectIsLoading } from './store/ui/ui.selectors';
import { AuthActions } from './features/auth/store/auth.actions';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AsyncPipe, NgIf, MatProgressBarModule],
  template: `
    <mat-progress-bar
      *ngIf="isLoading$ | async"
      mode="indeterminate"
      class="global-loader"
    ></mat-progress-bar>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .global-loader {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 9999;
    }
  `]
})
export class AppComponent implements OnInit {
  isLoading$ = this.store.select(selectIsLoading);

  constructor(private readonly store: Store<AppState>) {}

  ngOnInit(): void {
    // Try to restore session on app start
    this.store.dispatch(AuthActions.restoreSession());
  }
}
