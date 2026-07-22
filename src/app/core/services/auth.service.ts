import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User, LoginRequest, RegisterRequest, AuthResponse } from '../models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  currentUser = signal<User | null>(null);

  constructor() {
    const saved = localStorage.getItem('telehealth_current_user');
    if (saved) {
      try {
        this.currentUser.set(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('telehealth_current_user');
      }
    }
  }

  getToken(): string | null {
    return localStorage.getItem('telehealth_token');
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/login', credentials).pipe(
      tap(res => this.setSession(res))
    );
  }

  register(userData: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/register', userData).pipe(
      tap(res => this.setSession(res))
    );
  }

  forgotPassword(email: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>('/api/auth/forgot-password', { email });
  }

  verifyOtp(email: string, otp: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/verify-otp', { email, otp }).pipe(
      tap(res => this.setSession(res))
    );
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('telehealth_current_user');
    localStorage.removeItem('telehealth_token');
  }

  updateProfile(updatedUser: Partial<User>): Observable<User> {
    return this.http.post<User>('/api/patient/profile', updatedUser).pipe(
      tap(user => {
        const fullUser = { ...this.currentUser(), ...user } as User;
        this.currentUser.set(fullUser);
        localStorage.setItem('telehealth_current_user', JSON.stringify(fullUser));
      })
    );
  }

  private setSession(authRes: AuthResponse): void {
    this.currentUser.set(authRes.user);
    localStorage.setItem('telehealth_current_user', JSON.stringify(authRes.user));
    localStorage.setItem('telehealth_token', authRes.token);
  }
}
