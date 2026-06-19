import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly AUTH_KEY = 'viajes_auth_session';
  
  // Track if user is authenticated with a read-only signal
  private readonly _isAuthenticated = signal<boolean>(this.checkInitialAuthStatus());

  readonly isAuthenticatedSignal = this._isAuthenticated.asReadonly();

  private checkInitialAuthStatus(): boolean {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem(this.AUTH_KEY) === 'authenticated';
      }
    } catch (e) {
      console.error('LocalStorage not available:', e);
    }
    return false;
  }

  isAuthenticated(): boolean {
    return this._isAuthenticated();
  }

  login(email: string, password: string): boolean {
    if (email === 'admin@miapp.com' && password === '123456') {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem(this.AUTH_KEY, 'authenticated');
        }
      } catch (e) {
        console.error('Error writing to LocalStorage:', e);
      }
      this._isAuthenticated.set(true);
      return true;
    }
    return false;
  }

  logout(): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(this.AUTH_KEY);
      }
    } catch (e) {
      console.error('Error removing from LocalStorage:', e);
    }
    this._isAuthenticated.set(false);
  }
}
