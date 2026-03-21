import { createReducer, on } from '@ngrx/store';
import { AuthResponse } from '../../../shared/models/user.model';
import * as AuthActions from './auth.actions';

export interface AuthState {
  user: AuthResponse | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  forgotPasswordSuccess: boolean;
  resetPasswordSuccess: boolean;
}

export const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null,
  forgotPasswordSuccess: false,
  resetPasswordSuccess: false
};

export const authReducer = createReducer(
  initialState,

  on(AuthActions.login, AuthActions.register, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(AuthActions.loginSuccess, AuthActions.registerSuccess, (state, { response }) => ({
    ...state,
    loading: false,
    user: response,
    token: response.token,
    error: null
  })),

  on(AuthActions.loginFailure, AuthActions.registerFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error: error
  })),

  on(AuthActions.forgotPassword, AuthActions.resetPassword, (state) => ({
  ...state,
  loading: true,
  error: null,
  forgotPasswordSuccess: false,
  resetPasswordSuccess: false
})),

on(AuthActions.forgotPasswordSuccess, (state) => ({
  ...state,
  loading: false,
  forgotPasswordSuccess: true
})),

on(AuthActions.forgotPasswordFailure, AuthActions.resetPasswordFailure, (state, { error }) => ({
  ...state,
  loading: false,
  error: error
})),

on(AuthActions.resetPasswordSuccess, (state) => ({
  ...state,
  loading: false,
  resetPasswordSuccess: true
})),

on(AuthActions.clearError, (state) => ({
  ...state,
  error: null
})),

  on(AuthActions.logout, () => initialState)
);