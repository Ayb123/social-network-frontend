import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AuthState>('auth');

export const selectUser = createSelector(
  selectAuthState,
  (state) => state.user
);

export const selectToken = createSelector(
  selectAuthState,
  (state) => state.token
);

export const selectLoading = createSelector(
  selectAuthState,
  (state) => state.loading
);

export const selectError = createSelector(
  selectAuthState,
  (state) => state.error
);

export const selectIsLoggedIn = createSelector(
  selectAuthState,
  (state) => !!state.token
);

export const selectForgotPasswordSuccess = createSelector(
  selectAuthState,
  (state) => state.forgotPasswordSuccess
);

export const selectResetPasswordSuccess = createSelector(
  selectAuthState,
  (state) => state.resetPasswordSuccess
);

export const selectRole = createSelector(
  selectAuthState,
  (state) => state.user?.role
);

export const selectIsAdmin = createSelector(
  selectAuthState,
  (state) => state.user?.role === 'ROLE_ADMIN'
);