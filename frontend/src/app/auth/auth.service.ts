import { Injectable, computed, signal } from '@angular/core';
import { LoginCredentials, LoginResult } from './auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private static readonly USERNAME_PATTERN = /^test/i;
  private static readonly PASSWORD_PATTERN = /^\d{8,}$/;

  private readonly currentUser = signal<string | null>(null);

  readonly authenticatedUsername = this.currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUser() !== null);

  validateCredentials(credentials: LoginCredentials): boolean {
    return (
      AuthService.USERNAME_PATTERN.test(credentials.username) &&
      AuthService.PASSWORD_PATTERN.test(credentials.password)
    );
  }

  login(credentials: LoginCredentials): LoginResult {
    if (!this.validateCredentials(credentials)) {
      return { success: false };
    }

    this.currentUser.set(credentials.username);
    return { success: true };
  }

  logout(): void {
    this.currentUser.set(null);
  }
}
