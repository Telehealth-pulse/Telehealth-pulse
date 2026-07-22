import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 select-none bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div class="max-w-md w-full space-y-8 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-100 dark:shadow-none transition-colors duration-300">
        
        <!-- Header -->
        <div class="text-center">
          <h2 class="text-3xl font-black text-slate-900 dark:text-white font-display">Recover Password</h2>
          <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Enter your account email to dispatch a 6-digit OTP passcode.
          </p>
        </div>

        <!-- Form -->
        <form [formGroup]="forgotForm" (ngSubmit)="onSubmit()" class="space-y-5">
          <div>
            <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
            <input type="email" formControlName="email"
                   class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all"
                   placeholder="Enter your email" />
            @if (forgotForm.get('email')?.touched && forgotForm.get('email')?.errors?.['required']) {
              <span class="text-rose-500 text-[10px] font-semibold mt-1 block">Email is required.</span>
            }
            @if (forgotForm.get('email')?.touched && forgotForm.get('email')?.errors?.['email']) {
              <span class="text-rose-500 text-[10px] font-semibold mt-1 block">Invalid email format.</span>
            }
          </div>

          <button type="submit" [disabled]="forgotForm.invalid || isLoading"
                  class="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-md shadow-primary-500/20 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none transition-all text-sm flex items-center justify-center gap-2">
            @if (isLoading) {
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            }
            Send Recovery Code
          </button>
        </form>

        <div class="text-center pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
          <p>
            Remember password? 
            <a routerLink="/auth/login" class="font-bold text-primary-500 hover:text-primary-600 transition-colors">Sign In</a>
          </p>
        </div>

      </div>
    </div>
  `
})
export class ForgotPasswordComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  isLoading = false;

  forgotForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  onSubmit() {
    if (this.forgotForm.invalid) return;

    this.isLoading = true;
    this.authService.forgotPassword(this.forgotForm.value.email).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.toastService.success(res.message);
        // Redirect to OTP verification, passing email in navigation state
        this.router.navigate(['/auth/otp-verification'], { state: { email: this.forgotForm.value.email, type: 'reset' } });
      },
      error: () => {
        this.isLoading = false;
        this.toastService.error('Failed to submit recovery request. Verify email.');
      }
    });
  }
}
export type ForgotPasswordComponent = typeof ForgotPasswordComponent;
