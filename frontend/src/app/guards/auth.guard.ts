import { Injectable } from '@angular/core';
import { Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const user = this.authService.getCurrentUser();
    const requiredRole = route.data['role'];
    
    if (!user) {
      this.router.navigate(['/login']);
      return false;
    }
    
    if (requiredRole && user.role !== requiredRole) {
      // Rediriger selon le rôle
      if (user.role === 'PARTICIPANT') {
        this.router.navigate(['/part/dash']);
      } else if (user.role === 'ORGANIZER') {
        this.router.navigate(['/org/dash']);
      } else {
        this.router.navigate(['/']);
      }
      return false;
    }
    
    return true;
  }
}
