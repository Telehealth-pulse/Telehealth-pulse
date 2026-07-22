import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

@Component({
  selector: 'app-login',

  standalone: true,

  imports: [
    ReactiveFormsModule,
    RouterLink
  ],

  templateUrl: './login.html',

  styleUrls: ['./login.scss']
})
export class Login {

  private fb = inject(FormBuilder);
  private router = inject(Router);

  showPassword = signal(false);

  loginForm = this.fb.group({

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
        Validators.required
      ]
    ],

    rememberMe: [
      false
    ]

  });

  togglePassword(): void {

    this.showPassword.update(
      value => !value
    );

  }

  onLogin(): void {

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;

    }

    console.log(
      'Login:',
      this.loginForm.value
    );

    /*
      Temporary navigation preserved from
      your existing implementation.

      Later this will be replaced by the
      actual AuthService/backend login flow.
    */

    this.router.navigate([
      '/patient-dashboard'
    ]);

  }

}