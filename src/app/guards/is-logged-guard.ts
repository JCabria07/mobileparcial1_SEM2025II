import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { ToastService } from '../services/toast';

@Injectable({
  providedIn: 'root'
})
export class IsLoggedGuard implements CanActivate {

  constructor(
    private authService: AuthService, 
    private router: Router,
    private toastService: ToastService
  ) {}

  canActivate(): boolean {
    if (this.authService.isAuthenticated()) {
      this.toastService.show('Ya usted está logueado, será redireccionado al dashboard', 3000, 'warning');
      this.router.navigateByUrl('/home');
      return false;
    } else {
      return true;
    }
  }
}
