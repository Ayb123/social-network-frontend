import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { catchError, map, mergeMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import * as AuthActions from './auth.actions';
import { AuthService } from '../../../core/services/auth.service';

@Injectable()
export class AuthEffects {

  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ request }) =>
        this.authService.login(request).pipe(
          map(response => AuthActions.loginSuccess({ response })),
          catchError(error => of(AuthActions.loginFailure({
            error: error.error?.error || 'Erreur de connexion'
          })))
        )
      )
    )
  );

  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      mergeMap(({ request }) =>
        this.authService.register(request).pipe(
          map(response => AuthActions.registerSuccess({ response })),
          catchError(error => of(AuthActions.registerFailure({
            error: error.error?.error || 'Erreur d\'inscription'
          })))
        )
      )
    )
  );

  loginSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loginSuccess, AuthActions.registerSuccess),
      tap(({ response }) => {
        this.authService.saveToken(response.token);
        this.authService.saveUser(response);
        this.router.navigate(['/feed']);
      })
    ),
    { dispatch: false }
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      tap(() => {
        this.authService.logout();
        this.router.navigate(['/auth/login']);
      })
    ),
    { dispatch: false }
  );

forgotPassword$ = createEffect(() =>
  this.actions$.pipe(
    ofType(AuthActions.forgotPassword),
    mergeMap(({ request }) =>
      this.authService.forgotPassword(request).pipe(
        map(() => AuthActions.forgotPasswordSuccess()),
        catchError(error => of(AuthActions.forgotPasswordFailure({
          error: error.error?.error || 'Une erreur est survenue'
        })))
      )
    )
  )
);

resetPassword$ = createEffect(() =>
  this.actions$.pipe(
    ofType(AuthActions.resetPassword),
    mergeMap(({ request }) =>
      this.authService.resetPassword(request).pipe(
        map(() => AuthActions.resetPasswordSuccess()),
        catchError(error => of(AuthActions.resetPasswordFailure({
          error: error.error?.error || 'Une erreur est survenue'
        })))
      )
    )
  )
);

resetPasswordSuccess$ = createEffect(() =>
  this.actions$.pipe(
    ofType(AuthActions.resetPasswordSuccess),
    tap(() => {
      this.router.navigate(['/auth/login']);
    })
  ),
  { dispatch: false }
);

}