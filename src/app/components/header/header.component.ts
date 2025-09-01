import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth'; 
import { ToastService } from '../../services/toast';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: false
})
export class HeaderComponent {

  constructor(
    private router: Router,
    private storage: AuthService,
    private toast: ToastService
  ) {}

  logout() {
    // Cambiar estado de isLoggedIn a false.
    this.storage.logout();

    // Mostrar mensaje 
    this.toast.show('Sesión cerrada exitosamente', 2000, 'success');

    // Redirigir a login
    this.router.navigate(['/login']);
  }
}
