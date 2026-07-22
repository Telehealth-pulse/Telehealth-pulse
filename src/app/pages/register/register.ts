import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,

  imports: [
    ReactiveFormsModule,
    RouterLink
  ],

  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class Register {

  private fb = inject(FormBuilder);
  private router = inject(Router);

  showPassword = signal(false);
  showConfirmPassword = signal(false);

  registerForm = this.fb.group(
    {
      role: [
        'patient',
        Validators.required
      ],

      fullName: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8)
        ]
      ],

      confirmPassword: [
        '',
        Validators.required
      ],

      agreeTerms: [
        false,
        Validators.requiredTrue
      ]
    },

    {
      validators:
        this.passwordMatchValidator
    }
  );


  passwordMatchValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const password =
      control.get('password')?.value;

    const confirmPassword =
      control.get('confirmPassword')?.value;

    if (
      !password ||
      !confirmPassword
    ) {
      return null;
    }

    return password === confirmPassword
      ? null
      : { passwordMismatch: true };
  }


  selectRole(
    role: 'patient' | 'doctor'
  ): void {

    this.registerForm.controls.role
      .setValue(role);

  }


  togglePassword(): void {

    this.showPassword.update(
      value => !value
    );

  }


  toggleConfirmPassword(): void {

    this.showConfirmPassword.update(
      value => !value
    );

  }


  onRegister(): void {

    if (this.registerForm.invalid) {

      this.registerForm.markAllAsTouched();

      return;
    }

    console.log(
      'Registration:',
      this.registerForm.value
    );

    /*
      Temporary frontend flow.

      Replace this with AuthService.register()
      when your Spring Boot backend registration
      API is connected.
    */

    this.router.navigate(['/login']);
  }

}