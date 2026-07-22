import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-[90vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 select-none bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div class="max-w-md w-full space-y-8 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-100 dark:shadow-none transition-colors duration-300">
        
        <!-- Header -->
        <div class="text-center">
          <h2 class="text-3xl font-black text-slate-900 dark:text-white font-display">Create Account</h2>
          <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Join TeleHealth Pulse as a Patient, Doctor, or Administrator.
          </p>
        </div>

        <!-- Form -->
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">First Name</label>
              <input type="text" formControlName="firstName"
                     class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
              @if (registerForm.get('firstName')?.touched && registerForm.get('firstName')?.errors?.['required']) {
                <span class="text-rose-500 text-[10px] font-semibold block mt-0.5">Required.</span>
              }
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">Last Name</label>
              <input type="text" formControlName="lastName"
                     class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
              @if (registerForm.get('lastName')?.touched && registerForm.get('lastName')?.errors?.['required']) {
                <span class="text-rose-500 text-[10px] font-semibold block mt-0.5">Required.</span>
              }
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
            <input type="email" formControlName="email"
                   class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
            @if (registerForm.get('email')?.touched && registerForm.get('email')?.errors?.['required']) {
              <span class="text-rose-500 text-[10px] font-semibold block mt-0.5">Email is required.</span>
            }
            @if (registerForm.get('email')?.touched && registerForm.get('email')?.errors?.['email']) {
              <span class="text-rose-500 text-[10px] font-semibold block mt-0.5">Invalid format.</span>
            }
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">Phone Number</label>
            <input type="text" formControlName="phoneNumber" placeholder="+1 (555) 000-0000"
                   class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
            @if (registerForm.get('phoneNumber')?.touched && registerForm.get('phoneNumber')?.errors?.['required']) {
              <span class="text-rose-500 text-[10px] font-semibold block mt-0.5">Phone number is required.</span>
            }
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">Role Selection</label>
            <select formControlName="role" (change)="onRoleChange()"
                    class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-850 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all">
              <option value="patient">Patient</option>
              <option value="doctor">Doctor (Clinical Reviewer)</option>
              <option value="admin">Admin (System Monitor)</option>
            </select>
          </div>

          <!-- Conditional specialty field for doctors -->
          @if (registerForm.get('role')?.value === 'doctor') {
            <div class="animate-fade-in">
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">Medical Specialty</label>
              <select formControlName="specialty"
                      class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all">
                <option value="Emergency Medicine">Emergency Medicine</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="General Practice">General Practice</option>
              </select>
            </div>
          }

          <div>
            <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
            <input type="password" formControlName="password" placeholder="Min 6 characters"
                   class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
            @if (registerForm.get('password')?.touched && registerForm.get('password')?.errors?.['required']) {
              <span class="text-rose-500 text-[10px] font-semibold block mt-0.5">Password is required.</span>
            }
            @if (registerForm.get('password')?.touched && registerForm.get('password')?.errors?.['minlength']) {
              <span class="text-rose-500 text-[10px] font-semibold block mt-0.5">Must be at least 6 characters.</span>
            }
          </div>

          <button type="submit" [disabled]="registerForm.invalid || isLoading"
                  class="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-md shadow-primary-500/20 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none transition-all text-sm flex items-center justify-center gap-2">
            @if (isLoading) {
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            }
            Create Account
          </button>
        </form>

        <div class="text-center pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
          <p>
            Already have an account? 
            <a routerLink="/auth/login" class="font-bold text-primary-500 hover:text-primary-600 transition-colors">Sign In</a>
          </p>
        </div>

      </div>
    </div>
  `
})
export class RegisterComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  isLoading = false;

  registerForm: FormGroup = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phoneNumber: ['', Validators.required],
    role: ['patient', Validators.required],
    specialty: [''],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  ngOnInit() {
    this.onRoleChange();
  }

  onRoleChange() {
    const role = this.registerForm.get('role')?.value;
    const specialtyCtrl = this.registerForm.get('specialty');
    if (role === 'doctor') {
      specialtyCtrl?.setValidators([Validators.required]);
      specialtyCtrl?.setValue('General Practice');
    } else {
      specialtyCtrl?.clearValidators();
      specialtyCtrl?.setValue('');
    }
    specialtyCtrl?.updateValueAndValidity();
  }

  onSubmit() {
    if (this.registerForm.invalid) return;

    this.isLoading = true;
    this.authService.register(this.registerForm.value).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.toastService.success(`Account created successfully for ${res.user.firstName}! Proceeding to Login.`);
        this.router.navigate(['/auth/login']);
      },
      error: () => {
        this.isLoading = false;
        this.toastService.error('Registration failed. Please check entries.');
      }
    });
  }
}
export type RegisterComponent = typeof RegisterComponent;
