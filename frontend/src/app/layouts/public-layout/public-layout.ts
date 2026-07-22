import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import {
  NavbarComponent
} from '../../shared/components/navbar/navbar';

import {
  FooterComponent
} from '../../shared/components/footer/footer';

@Component({
  selector: 'app-public-layout',

  standalone: true,

  imports: [
    CommonModule,
    RouterOutlet,
    NavbarComponent,
    FooterComponent
  ],

  template: `
    <div class="public-shell">

      <app-navbar></app-navbar>

      <main class="public-content">

        <router-outlet></router-outlet>

      </main>

      <app-footer></app-footer>

    </div>
  `,

  styles: [`

    :host {
      display: block;
    }

    .public-shell {
      min-height: 100vh;

      display: flex;

      flex-direction: column;

      background: #ffffff;
    }

    .public-content {
      flex: 1;
    }

  `]
})
export class PublicLayoutComponent {}