import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AuthService } from '../../../../core/services/auth.service';
import * as AuthActions from '../../store/auth.actions';

@Component({
  selector: 'app-oauth2-callback',
  standalone: true,
  imports: [],
  templateUrl: './oauth2-callback.component.html',
  styleUrl: './oauth2-callback.component.scss'
})
export class Oauth2CallbackComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private store: Store
  ) {}


ngOnInit(): void {
    const token = this.route.snapshot.queryParams['token'];
    
    if (token) {
      this.authService.saveToken(token);
      this.authService.getCurrentUser(token).subscribe({
        next: (user) => {
          this.authService.saveUser(user);
          this.store.dispatch(AuthActions.loginSuccess({ response: { ...user, token } }));
          this.router.navigate(['/feed']);
        },
        error: (err) => {
          this.router.navigate(['/auth/login']);
        }
      });
    } else {
      this.router.navigate(['/auth/login']);
    }
}}