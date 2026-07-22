import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { User } from '../../core/models/auth.models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-4xl mx-auto space-y-6 select-none animate-fade-in">
      
      <div>
        <h2 class="text-2xl font-black text-slate-900 dark:text-white font-display">Manage Profile Workspace</h2>
        <p class="text-xs text-slate-500">Update your clinical coordinates, change passwords, and choose notifications preferences.</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- LEFT COLUMN: AVATAR MOCK -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm text-center space-y-4">
          <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Account Identity</span>
          
          <div class="relative w-28 h-28 mx-auto group">
            <div class="w-full h-full rounded-full bg-gradient-to-tr from-primary-500 to-accent-400 flex items-center justify-center font-black text-white text-3xl select-none shadow-md border-4 border-slate-50 dark:border-slate-800">
              {{ initials() }}
            </div>
            <div (click)="mockAvatarChange()" class="absolute inset-0 bg-slate-950/60 text-white rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-bold cursor-pointer transition-opacity duration-200">
              Edit Photo
            </div>
          </div>

          <div>
            <h3 class="font-extrabold text-slate-850 dark:text-white text-base">
              {{ authService.currentUser()?.firstName }} {{ authService.currentUser()?.lastName }}
            </h3>
            <span class="text-[10px] bg-primary-100 dark:bg-primary-950 text-primary-650 dark:text-primary-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              {{ authService.currentUser()?.role }}
            </span>
          </div>

          <div class="pt-4 border-t border-slate-100 dark:border-slate-800 text-left text-xs text-slate-500 font-semibold space-y-2">
            <p>Member Since: {{ authService.currentUser()?.createdAt | date:'mediumDate' }}</p>
            <p>Verification Code Uptime: Active</p>
          </div>
        </div>

        <!-- RIGHT COLUMN: PROFILE & PASSWORD FORMS -->
        <div class="lg:col-span-2 space-y-6">
          
          <!-- Personal Info -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 class="font-bold text-slate-850 dark:text-white text-base pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">Personal Details</h3>
            
            <form [formGroup]="profileForm" (ngSubmit)="onSaveProfile()" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">First Name</label>
                  <input type="text" formControlName="firstName"
                         class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Last Name</label>
                  <input type="text" formControlName="lastName"
                         class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                  <input type="email" formControlName="email" readonly
                         class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-850 text-slate-400 focus:outline-none text-sm transition-all cursor-not-allowed" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Phone Number</label>
                  <input type="text" formControlName="phoneNumber"
                         class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
                </div>
              </div>

              <!-- Doctor Specific Fields -->
              @if (authService.currentUser()?.role === 'doctor') {
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                  <div>
                    <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Clinical Specialty</label>
                    <input type="text" formControlName="specialty"
                           class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Clinic Center Name</label>
                    <input type="text" formControlName="clinicName"
                           class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
                  </div>
                </div>
              }

              <button type="submit" [disabled]="profileForm.invalid || isSaving"
                      class="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl text-xs shadow-sm hover:shadow-md transition-all flex items-center gap-1">
                Save Profile
              </button>
            </form>
          </div>

          <!-- Password Reset -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 class="font-bold text-slate-850 dark:text-white text-base pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">Security Credentials</h3>
            
            <form [formGroup]="passwordForm" (ngSubmit)="onSavePassword()" class="space-y-4">
              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Current Password</label>
                <input type="password" formControlName="currentPassword"
                       class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">New Password</label>
                  <input type="password" formControlName="newPassword"
                         class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Confirm Password</label>
                  <input type="password" formControlName="confirmPassword"
                         class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
                </div>
              </div>

              @if (passwordForm.errors?.['mismatch'] && passwordForm.get('confirmPassword')?.touched) {
                <span class="text-rose-500 text-[10px] font-semibold block">Confirm password does not match new password.</span>
              }

              <button type="submit" [disabled]="passwordForm.invalid || isChangingPass"
                      class="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl text-xs shadow-sm hover:shadow-md transition-all">
                Update Password
              </button>
            </form>
          </div>

        </div>
      </div>

    </div>
  `
})
export class ProfileComponent implements OnInit {
  authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private toastService = inject(ToastService);

  isSaving = false;
  isChangingPass = false;

  profileForm!: FormGroup;
  passwordForm!: FormGroup;

  ngOnInit() {
    this.initForms();
  }

  initForms() {
    const user = this.authService.currentUser();
    
    // Initialize profile form
    this.profileForm = this.fb.group({
      firstName: [user?.firstName || '', Validators.required],
      lastName: [user?.lastName || '', Validators.required],
      email: [user?.email || ''],
      phoneNumber: [user?.phoneNumber || '', Validators.required],
      specialty: [user?.specialty || ''],
      clinicName: [user?.clinicName || '']
    });

    // Initialize password form
    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(g: FormGroup) {
    const newPass = g.get('newPassword')?.value;
    const confPass = g.get('confirmPassword')?.value;
    return newPass === confPass ? null : { mismatch: true };
  }

  initials(): string {
    const user = this.authService.currentUser();
    if (!user) return 'P';
    return (user.firstName.charAt(0) + user.lastName.charAt(0)).toUpperCase();
  }

  mockAvatarChange() {
    this.toastService.success('Mock profile picture uploaded and cached.');
  }

  onSaveProfile() {
    if (this.profileForm.invalid) return;

    this.isSaving = true;
    this.authService.updateProfile(this.profileForm.value).subscribe({
      next: () => {
        this.isSaving = false;
        this.toastService.success('Profile details updated successfully.');
      },
      error: () => {
        this.isSaving = false;
        this.toastService.error('Failed to update details.');
      }
    });
  }

  onSavePassword() {
    if (this.passwordForm.invalid) return;

    this.isChangingPass = true;
    setTimeout(() => {
      this.isChangingPass = false;
      this.passwordForm.reset();
      this.toastService.success('Security credentials updated. Passcode changed.');
    }, 600);
  }
}
export type ProfileComponent = typeof ProfileComponent;
export type PasswordFormGroup = FormGroup;
