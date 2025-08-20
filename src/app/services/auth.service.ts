import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
  id: number;
  email: string;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private users: User[] = [];
  private currentUserSubject = new BehaviorSubject<User | null>(null);

  constructor(private router: Router) {
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
      this.users = JSON.parse(savedUsers);
    }

    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      this.currentUserSubject.next(JSON.parse(currentUser));
    }
  }

  register(email: string, password: string, name: string): boolean {
    if (this.users.find(user => user.email === email)) {
      return false;
    }

    const newUser: User = {
      id: Date.now(),
      email,
      name
    };

    this.users.push(newUser);
    localStorage.setItem('users', JSON.stringify(this.users));
    localStorage.setItem('userPassword_' + email, password);

    return true;
  }

  login(email: string, password: string): boolean {
    const user = this.users.find(u => u.email === email);
    const savedPassword = localStorage.getItem('userPassword_' + email);

    if (user && savedPassword === password) {
      this.currentUserSubject.next(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }

    return false;
  }

  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
}
