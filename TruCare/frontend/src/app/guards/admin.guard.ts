import { Injectable } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * Admin Guard
 * Restricts access to admin-only routes
 */
@Injectable({
  providedIn: 'root'
})
export class AdminGuard  {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if (this.authService.isAuthenticated && this.authService.isAdmin) {
      return true;
    }

    // Not admin, redirect to home
    return this.router.createUrlTree(['/']);
  }
}
