import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { AuthResponse } from '../../../../shared/models/user.model';
import { selectUser } from '../../../auth/store/auth.selectors';
import * as AuthActions from '../../../auth/store/auth.actions';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.scss'
})
export class FeedComponent implements OnInit {
  user$: Observable<AuthResponse | null>;

  constructor(
    private store: Store,
    private authService: AuthService
  ) {
    this.user$ = this.store.select(selectUser);
  }

  ngOnInit(): void {
    this.store.select(selectUser).pipe(take(1)).subscribe(user => {
      if (!user) {
        const savedUser = this.authService.getUser();
        const token = this.authService.getToken();
        if (savedUser && token) {
          this.store.dispatch(AuthActions.loginSuccess({
            response: { ...savedUser, token }
          }));
        }
      }
    });
  }

  logout(): void {
    this.store.dispatch(AuthActions.logout());
  }
}