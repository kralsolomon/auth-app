import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule],
  template: `


    <div class="container">
      <div class="welcome-card">
        <div class="welcome-header">
          <div class="user-avatar">
            {{ getUserInitials() }}
          </div>
          <h2>Привет, {{ currentUser?.name }}!</h2>
          <p class="subtitle">Вы успешно вошли в систему</p>
        </div>

        <div class="welcome-content">
          <div class="user-info">
            <h3>Информация о пользователе</h3>
            <div class="info-item">
              <span class="label">Имя:</span>
              <span class="value">{{ currentUser?.name }}</span>
            </div>
            <div class="info-item">
              <span class="label">Email:</span>
              <span class="value">{{ currentUser?.email }}</span>
            </div>
            <div class="info-item">
              <span class="label">ID пользователя:</span>
              <span class="value">{{ currentUser?.id }}</span>
            </div>
          </div>

          <div class="welcome-message">
            <h3>Добро пожаловать в нашу систему!</h3>
            <p>Здесь вы можете управлять своим профилем и пользоваться всеми возможностями приложения. Исследуйте функции и наслаждайтесь удобным интерфейсом!</p>
          </div>

          <div class="actions">
            <button class="btn btn-danger" (click)="logout()">
              Выйти из системы
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`

    .container {
      padding: 40px 20px;
    }

    .welcome-card {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      border-radius: 16px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    .welcome-header {
      background: cornflowerblue;
      color: white;
      padding: 40px;
      text-align: center;
    }

    .user-avatar {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      font-weight: bold;
      margin: 0 auto 20px;
      border: 3px solid rgba(255, 255, 255, 0.3);
    }

    .welcome-header h2 {
      margin: 0 0 10px 0;
      font-size: 32px;
      font-weight: 300;
    }

    .subtitle {
      margin: 0;
      opacity: 0.9;
      font-size: 16px;
    }

    .welcome-content {
      padding: 40px;
    }

    .user-info {
      background: #f8f9fa;
      border-radius: 12px;
      padding: 30px;
      margin-bottom: 30px;
      border-left: 4px solid #667eea;
    }

    .user-info h3 {
      margin: 0 0 20px 0;
      color: #333;
      font-size: 20px;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      padding: 10px 0;
      border-bottom: 1px solid #e9ecef;
    }

    .info-item:last-child {
      border-bottom: none;
      margin-bottom: 0;
    }

    .label {
      font-weight: 600;
      color: #495057;
    }

    .value {
      color: #667eea;
      font-weight: 500;
    }

    .welcome-message {
      text-align: center;
      margin-bottom: 30px;
    }

    .welcome-message h3 {
      color: #333;
      margin-bottom: 15px;
      font-size: 24px;
    }

    .welcome-message p {
      color: #666;
      line-height: 1.6;
      font-size: 16px;
    }

    .actions {
      text-align: center;
    }

    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-block;
    }

    .btn-danger {
      background: #EE5A24FF;
      color: white;
    }

    .btn-danger:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(238, 90, 36, 0.4);
    }

    @media (max-width: 768px) {

      .navbar h1 {
        font-size: 20px;
      }

      .welcome-card {
        margin: 20px 10px;
      }

      .welcome-header {
        padding: 30px 20px;
      }

      .welcome-header h2 {
        font-size: 24px;
      }

      .welcome-content {
        padding: 30px 20px;
      }

      .info-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
      }
    }
  `]
})
export class WelcomeComponent implements OnInit {
  currentUser: User | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
  }

  logout(): void {
    this.authService.logout();
  }

  getUserInitials(): string {
    if (this.currentUser?.name) {
      return this.currentUser.name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return 'U';
  }
}
