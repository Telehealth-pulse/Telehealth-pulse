import { Component, inject, OnInit, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormArray, FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-otp-verification',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 select-none bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div class="max-w-md w-full space-y-8 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-100 dark:shadow-none transition-colors duration-300">
        
        <!-- Header -->
        <div class="text-center">
          <div class="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-6 h-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z" />
            </svg>
          </div>
          <h2 class="text-3xl font-black text-slate-900 dark:text-white font-display">Verification Code</h2>
          <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">
            We have dispatched a 6-digit OTP passcode to <br />
            <span class="font-bold text-slate-700 dark:text-slate-200">{{ email }}</span>
          </p>
        </div>

        <!-- Form -->
        <form (ngSubmit)="onSubmit()" class="space-y-6">
          <!-- 6-digit Box inputs -->
          <div class="flex justify-between gap-2 max-w-xs mx-auto">
            @for (ctrl of otpControls; track $index; let idx = $index) {
              <input #otpInput
                     type="text"
                     maxlength="1"
                     [formControl]="ctrl"
                     (keyup)="onKeyUp($event, idx)"
                     (keydown)="onKeyDown($event, idx)"
                     class="w-11 h-12 text-center text-lg font-bold text-slate-800 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all select-none" />
            }
          </div>

          <button type="submit" [disabled]="isOtpInvalid() || isLoading"
                  class="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-md shadow-primary-500/20 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none transition-all text-sm flex items-center justify-center gap-2">
            @if (isLoading) {
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            }
            Verify Code
          </button>
        </form>

        <!-- Timer / Resend -->
        <div class="text-center pt-2 text-xs text-slate-500 dark:text-slate-400">
          @if (timer() > 0) {
            <p>Resend code in <span class="font-bold text-slate-800 dark:text-slate-200">{{ timer() }}s</span></p>
          } @else {
            <p>
              Didn't receive code? 
              <button (click)="resendCode()" class="font-bold text-primary-500 hover:text-primary-600 transition-colors">Resend Code</button>
            </p>
          }
        </div>

      </div>
    </div>
  `
})
export class OtpVerificationComponent implements OnInit {
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;

  email = 'patient@telehealth.com';
  type = 'login';
  isLoading = false;
  timer = signal<number>(30);
  intervalId: any;

  otpControls: FormControl[] = Array(6).fill(null).map(() => new FormControl('', [Validators.required, Validators.pattern(/^[0-9]$/)]));

  ngOnInit() {
    // Get state passed from login/forgot password
    const navigation = this.router.getCurrentNavigation();
    const state = navigation?.extras?.state as { email: string; type?: string };
    if (state?.email) {
      this.email = state.email;
    }
    if (state?.type) {
      this.type = state.type;
    }

    this.startTimer();
    this.toastService.info('Secure OTP sent. Hint: Enter 123456 to verify!');
  }

  startTimer() {
    this.timer.set(30);
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(() => {
      this.timer.update(t => {
        if (t <= 1) {
          clearInterval(this.intervalId);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  resendCode() {
    this.startTimer();
    this.toastService.success('OTP code resent. Check email/SMS.');
  }

  onKeyUp(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    // Filter value to only numbers
    if (value && !/^[0-9]$/.test(value)) {
      this.otpControls[index].setValue('');
      return;
    }

    if (value && index < 5) {
      // Move to next input box
      this.otpInputs.toArray()[index + 1].nativeElement.focus();
    }
  }

  onKeyDown(event: KeyboardEvent, index: number) {
    // Check if Backspace pressed
    if (event.key === 'Backspace' && !this.otpControls[index].value && index > 0) {
      // Focus on previous box
      this.otpControls[index - 1].setValue('');
      this.otpInputs.toArray()[index - 1].nativeElement.focus();
    }
  }

  isOtpInvalid(): boolean {
    return this.otpControls.some(ctrl => ctrl.invalid);
  }

  onSubmit() {
    if (this.isOtpInvalid()) return;

    const otpCode = this.otpControls.map(ctrl => ctrl.value).join('');
    
    // Accept 123456 as standard validation code in prototype
    if (otpCode !== '123456') {
      this.toastService.error('Invalid OTP passcode. Please enter 123456 for validation.');
      return;
    }

    this.isLoading = true;
    this.authService.verifyOtp(this.email, otpCode).subscribe({
      next: (res) => {
        this.isLoading = false;
        clearInterval(this.intervalId);

        if (this.type === 'reset') {
          this.toastService.success('OTP verified. Please set a new password on your profile.');
          this.router.navigate(['/profile']);
        } else {
          this.toastService.success(`Authentication Successful. Welcome ${res.user.firstName}!`);
          this.router.navigate([`/${res.user.role}/dashboard`]);
        }
      },
      error: () => {
        this.isLoading = false;
        this.toastService.error('Verification failed. Try again.');
      }
    });
  }
}
export type OtpVerificationComponent = typeof OtpVerificationComponent;
export type OtpControls = FormControl[];
