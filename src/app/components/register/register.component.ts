import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  template: `
    <div class="container">
      <div class="card">
        <div class="card-header">
          <h2>Регистрация</h2>
        </div>
        <div class="card-body">
          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="name">Имя:</label>
              <input
                type="text"
                id="name"
                class="form-control"
                [class.error]="registerForm.get('name')?.invalid && registerForm.get('name')?.touched"
                formControlName="name"
                required>
              <div class="error-text" *ngIf="registerForm.get('name')?.hasError('required') && registerForm.get('name')?.touched">
                Имя обязательно
              </div>
            </div>

            <div class="form-group">
              <label for="email">Email:</label>
              <input
                type="email"
                id="email"
                class="form-control"
                [class.error]="registerForm.get('email')?.invalid && registerForm.get('email')?.touched"
                formControlName="email"
                required>
              <div class="error-text" *ngIf="registerForm.get('email')?.hasError('required') && registerForm.get('email')?.touched">
                Email обязателен
              </div>
              <div class="error-text" *ngIf="registerForm.get('email')?.hasError('email') && registerForm.get('email')?.touched">
                Введите корректный email
              </div>
            </div>

            <div class="form-group">
              <label for="password">Пароль:</label>
              <input
                type="password"
                id="password"
                class="form-control"
                [class.error]="registerForm.get('password')?.invalid && registerForm.get('password')?.touched"
                formControlName="password"
                required>
              <div class="error-text" *ngIf="registerForm.get('password')?.hasError('required') && registerForm.get('password')?.touched">
                Пароль обязателен
              </div>
              <div class="error-text" *ngIf="registerForm.get('password')?.hasError('minlength') && registerForm.get('password')?.touched">
                Пароль должен содержать минимум 6 символов
              </div>
            </div>

            <div class="form-group">
              <label for="confirmPassword">Подтвердите пароль:</label>
              <input
                type="password"
                id="confirmPassword"
                class="form-control"
                [class.error]="registerForm.get('confirmPassword')?.invalid && registerForm.get('confirmPassword')?.touched || registerForm.hasError('passwordMismatch')"
                formControlName="confirmPassword"
                required>
              <div class="error-text" *ngIf="registerForm.get('confirmPassword')?.hasError('required') && registerForm.get('confirmPassword')?.touched">
                Подтверждение пароля обязательно
              </div>
              <div class="error-text" *ngIf="registerForm.hasError('passwordMismatch') && registerForm.get('confirmPassword')?.touched">
                Пароли не совпадают
              </div>
            </div>

            <div *ngIf="errorMessage" class="alert alert-error">
              {{ errorMessage }}
            </div>

            <div *ngIf="successMessage" class="alert alert-success">
              {{ successMessage }}
            </div>

            <button type="submit" class="btn btn-primary" [disabled]="!registerForm.valid">
              Зарегистрироваться
            </button>
          </form>
        </div>
        <div class="card-footer">
          <p>Уже есть аккаунт? <a routerLink="/login">Войдите</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }

    .card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
      width: 100%;
      max-width: 400px;
      overflow: hidden;
    }

    .card-header {
      background: cornflowerblue;
      color: white;
      padding: 30px;
      text-align: center;
    }

    .card-header h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 300;
    }

    .card-body {
      padding: 30px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: #333;
    }

    .form-control {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid #e1e5e9;
      border-radius: 8px;
      font-size: 14px;
      transition: all 0.3s ease;
      box-sizing: border-box;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .form-control.error {
      border-color: #e74c3c;
    }

    .error-text {
      color: #e74c3c;
      font-size: 12px;
      margin-top: 5px;
    }

    .alert {
      padding: 12px;
      border-radius: 6px;
      margin-bottom: 20px;
    }

    .alert-error {
      background-color: #fff5f5;
      color: #e74c3c;
      border: 1px solid #fecaca;
    }

    .alert-success {
      background-color: #f0fff4;
      color: #22c55e;
      border: 1px solid #bbf7d0;
    }

    .btn {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: cornflowerblue;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none !important;
      box-shadow: none !important;
    }

    .card-footer {
      background-color: #f8f9fa;
      padding: 20px;
      text-align: center;
    }

    .card-footer a {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
    }

    .card-footer a:hover {
      text-decoration: underline;
    }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      const { name, email, password } = this.registerForm.value;

      if (this.authService.register(email, password, name)) {
        this.successMessage = 'Регистрация успешна! Перенаправляем на страницу входа...';
        this.errorMessage = '';

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      } else {
        this.errorMessage = 'Пользователь с таким email уже существует';
        this.successMessage = '';
      }
    }
  }
}
