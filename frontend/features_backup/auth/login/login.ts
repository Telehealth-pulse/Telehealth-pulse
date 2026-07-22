import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 select-none bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div class="max-w-md w-full space-y-8 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-100 dark:shadow-none transition-colors duration-300">
        
        <!-- Header -->
        <div class="text-center">
          <h2 class="text-3xl font-black text-slate-900 dark:text-white font-display">Welcome Back</h2>
          <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Sign in to access your TeleHealth Pulse secure workspace.
          </p>
        </div>

        <!-- Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-5">
          <div>
            <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
            <input type="email" formControlName="email"
                   class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all"
                   placeholder="Enter your email" />
            @if (loginForm.get('email')?.touched && loginForm.get('email')?.errors?.['required']) {
              <span class="text-rose-500 text-[10px] font-semibold mt-1 block">Email is required.</span>
            }
            @if (loginForm.get('email')?.touched && loginForm.get('email')?.errors?.['email']) {
              <span class="text-rose-500 text-[10px] font-semibold mt-1 block">Invalid email format.</span>
            }
          </div>

          <div>
            <div class="flex justify-between items-center mb-2">
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Password</label>
              <a routerLink="/auth/forgot-password" class="text-xs font-semibold text-primary-500 hover:text-primary-600 transition-colors">
                Forgot Password?
              </a>
            </div>
            <input type="password" formControlName="password"
                   class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all"
                   placeholder="••••••••" />
            @if (loginForm.get('password')?.touched && loginForm.get('password')?.errors?.['required']) {
              <span class="text-rose-500 text-[10px] font-semibold mt-1 block">Password is required.</span>
            }
          </div>

          <button type="submit" [disabled]="loginForm.invalid || isLoading"
                  class="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-md shadow-primary-500/20 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none transition-all text-sm flex items-center justify-center gap-2">
            @if (isLoading) {
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            }
            Sign In
          </button>
        </form>

        <!-- Redirect to OTP/Register -->
        <div class="text-center pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400 space-y-2">
          <p>
            Don't have an account? 
            <a routerLink="/auth/register" class="font-bold text-primary-500 hover:text-primary-600 transition-colors">Register here</a>
          </p>
        </div>

        <!-- Prefilled Demo accounts (extremely convenient) -->
        <div class="mt-6 p-4 rounded-xl bg-slate-100/50 dark:bg-slate-800/35 border border-slate-200/50 dark:border-slate-850/50">
          <h4 class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 text-center">Demo Quick Sign-In</h4>
          <div class="grid grid-cols-3 gap-2">
            <button (click)="fillCredentials('patient@telehealth.com')" class="px-2 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold rounded-lg text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-950/20 hover:border-primary-300 transition-colors">
              Patient
            </button>
            <button (click)="fillCredentials('doctor@telehealth.com')" class="px-2 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold rounded-lg text-slate-700 dark:text-slate-300 hover:bg-accent-50 dark:hover:bg-accent-950/20 hover:border-accent-300 transition-colors">
              Doctor
            </button>
            <button (click)="fillCredentials('admin@telehealth.com')" class="px-2 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold rounded-lg text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 hover:border-purple-300 transition-colors">
              Admin
            </button>
          </div>
        </div>

      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  isLoading = false;

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['password123', [Validators.required, Validators.minLength(6)]] // default pass for demo convenience
  });

  fillCredentials(email: string) {
    this.loginForm.patchValue({
      email: email,
      password: 'password123'
    });
    this.onSubmit();
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    this.isLoading = true;
    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.toastService.success(`Welcome back, ${res.user.firstName}! Redirecting to dashboard.`);
        // Redirect to OTP verification for additional compliance feel, or directly to role dashboard
        // Let's redirect to OTP verification first so we demonstrate the OTP UI!
        // To do this, we pass the email in navigation state.
        this.router.navigate(['/auth/otp-verification'], { state: { email: res.user.email } });
      },
      error: () => {
        this.isLoading = false;
        this.toastService.error('Sign-in failed. Please verify your credentials and try again.');
      }
    });
  }
}
export type LoginComponent = typeof LoginComponent;
