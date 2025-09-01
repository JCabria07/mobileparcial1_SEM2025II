import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CountriesService } from '../../services/paises';
import { ToastService } from '../../services/toast';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  loginForm: FormGroup;
  registerForm: FormGroup;
  showRegisterModal: boolean = false;
  countries: any[] = [];

  constructor(
    private authService: AuthService,
    private countriesService: CountriesService,
    private fb: FormBuilder,
    private router: Router,
    private toastService: ToastService
  ) {
    // Formulario login
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Formulario registro
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      lastName: ['', Validators.required],
      regEmail: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      country: ['', Validators.required]
    }, { validators: this.passwordsMatch });
  }

  async ngOnInit() {
    const res = await this.countriesService.getCountries();
    this.countries = res.sort((a, b) => a.name.localeCompare(b.name));
  }

  passwordsMatch(group: AbstractControl): ValidationErrors | null {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { notMatching: true };
  }

  onLogin() {
    if (this.loginForm.invalid) return;

    const ok = this.authService.login(this.loginForm.value.email, this.loginForm.value.password);
    if (ok) {
      this.router.navigateByUrl('/home');
      this.toastService.show('¡Bienvenido!', 2000, 'success');
    } else {
      this.toastService.show('Credenciales incorrectas', 3000, 'danger');
    }
  }

  onRegister() {
    if (this.registerForm.invalid) return;

    const form = this.registerForm.value;

    this.authService.register({
      name: form.name,
      lastName: form.lastName,
      email: form.regEmail, 
      password: form.password,
      country: form.country
    });

    this.showRegisterModal = false;
    this.toastService.show('Registro exitoso', 2500, 'success');
  }
}
