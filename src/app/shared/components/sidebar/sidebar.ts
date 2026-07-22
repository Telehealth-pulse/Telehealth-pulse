import {
  Component,
  inject,
  signal
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import {
  AuthService
} from '../../../core/services/auth.service';


interface MenuItem {

  label: string;

  route: string;

  icon:
    | 'dashboard'
    | 'assessment'
    | 'triage'
    | 'history'
    | 'profile'
    | 'appointments'
    | 'patients'
    | 'alerts'
    | 'users'
    | 'doctors'
    | 'analytics';

}


@Component({

  selector: 'app-sidebar',

  standalone: true,

  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive
  ],

  template: `

    <aside
      class="sidebar"
      [class.collapsed]="isCollapsed()">


      <!-- =========================
           BRAND
      ========================== -->

      <div class="sidebar-header">

        <a
          routerLink="/"
          class="brand">

          <span class="brand-mark">

            <svg viewBox="0 0 24 24">

              <path
                d="M3 12h4l2-5 4 10 2-5h6">
              </path>

            </svg>

          </span>


          @if (!isCollapsed()) {

            <span class="brand-name">

              TeleHealth<span>Pulse</span>

            </span>

          }

        </a>


        <button
          type="button"
          class="collapse-button"
          (click)="toggleCollapse()"
          [attr.aria-label]="
            isCollapsed()
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          ">

          @if (isCollapsed()) {

            <svg viewBox="0 0 24 24">

              <path
                d="m9 18 6-6-6-6">
              </path>

            </svg>

          } @else {

            <svg viewBox="0 0 24 24">

              <path
                d="m15 18-6-6 6-6">
              </path>

            </svg>

          }

        </button>

      </div>


      <!-- =========================
           NAVIGATION
      ========================== -->

      <div class="navigation-section">

        @if (!isCollapsed()) {

          <span class="navigation-label">

            MAIN MENU

          </span>

        }


        <nav class="navigation">

          @for (
            item of getMenuItems();
            track item.label
          ) {

            <a
              [routerLink]="item.route"

              routerLinkActive="active"

              [routerLinkActiveOptions]="{
                exact:
                  item.label === 'Dashboard' ||
                  item.label === 'Admin Dashboard'
              }"

              class="nav-item"

              [attr.title]="
                isCollapsed()
                  ? item.label
                  : null
              ">


              <span class="nav-icon">


                @switch (item.icon) {


                  @case ('dashboard') {

                    <svg viewBox="0 0 24 24">

                      <rect
                        x="3"
                        y="3"
                        width="7"
                        height="7"
                        rx="1">
                      </rect>

                      <rect
                        x="14"
                        y="3"
                        width="7"
                        height="7"
                        rx="1">
                      </rect>

                      <rect
                        x="3"
                        y="14"
                        width="7"
                        height="7"
                        rx="1">
                      </rect>

                      <rect
                        x="14"
                        y="14"
                        width="7"
                        height="7"
                        rx="1">
                      </rect>

                    </svg>

                  }


                  @case ('assessment') {

                    <svg viewBox="0 0 24 24">

                      <path
                        d="M12 3v3">
                      </path>

                      <path
                        d="M12 18v3">
                      </path>

                      <path
                        d="M3 12h3">
                      </path>

                      <path
                        d="M18 12h3">
                      </path>

                      <circle
                        cx="12"
                        cy="12"
                        r="4">
                      </circle>

                      <path
                        d="m5.6 5.6 2.1 2.1">
                      </path>

                      <path
                        d="m16.3 16.3 2.1 2.1">
                      </path>

                    </svg>

                  }


                  @case ('triage') {

                    <svg viewBox="0 0 24 24">

                      <path
                        d="M12 3 5 6v5
                           c0 4.8 2.9 8.1 7 10
                           4.1-1.9 7-5.2 7-10V6l-7-3Z">
                      </path>

                      <path
                        d="M12 8v4">
                      </path>

                      <path
                        d="M12 16h.01">
                      </path>

                    </svg>

                  }


                  @case ('history') {

                    <svg viewBox="0 0 24 24">

                      <path
                        d="M3 12a9 9 0 1 0 3-6.7">
                      </path>

                      <path
                        d="M3 4v5h5">
                      </path>

                      <path
                        d="M12 7v5l3 2">
                      </path>

                    </svg>

                  }


                  @case ('profile') {

                    <svg viewBox="0 0 24 24">

                      <circle
                        cx="12"
                        cy="8"
                        r="4">
                      </circle>

                      <path
                        d="M4 21a8 8 0 0 1 16 0">
                      </path>

                    </svg>

                  }


                  @case ('appointments') {

                    <svg viewBox="0 0 24 24">

                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="16"
                        rx="2">
                      </rect>

                      <path
                        d="M16 3v4">
                      </path>

                      <path
                        d="M8 3v4">
                      </path>

                      <path
                        d="M3 10h18">
                      </path>

                    </svg>

                  }


                  @case ('patients') {

                    <svg viewBox="0 0 24 24">

                      <path
                        d="M16 21v-2
                           a4 4 0 0 0-4-4H6
                           a4 4 0 0 0-4 4v2">
                      </path>

                      <circle
                        cx="9"
                        cy="7"
                        r="4">
                      </circle>

                      <path
                        d="M22 21v-2
                           a4 4 0 0 0-3-3.87">
                      </path>

                    </svg>

                  }


                  @case ('alerts') {

                    <svg viewBox="0 0 24 24">

                      <path
                        d="M18 8a6 6 0 0 0-12 0
                           c0 7-3 7-3 9h18
                           c0-2-3-2-3-9">
                      </path>

                      <path
                        d="M10 21h4">
                      </path>

                    </svg>

                  }


                  @case ('users') {

                    <svg viewBox="0 0 24 24">

                      <path
                        d="M16 21v-2
                           a4 4 0 0 0-4-4H6
                           a4 4 0 0 0-4 4v2">
                      </path>

                      <circle
                        cx="9"
                        cy="7"
                        r="4">
                      </circle>

                      <path
                        d="M19 8v6">
                      </path>

                      <path
                        d="M22 11h-6">
                      </path>

                    </svg>

                  }


                  @case ('doctors') {

                    <svg viewBox="0 0 24 24">

                      <circle
                        cx="12"
                        cy="7"
                        r="4">
                      </circle>

                      <path
                        d="M5 21a7 7 0 0 1 14 0">
                      </path>

                      <path
                        d="M19 3v4">
                      </path>

                      <path
                        d="M17 5h4">
                      </path>

                    </svg>

                  }


                  @case ('analytics') {

                    <svg viewBox="0 0 24 24">

                      <path
                        d="M4 20V10">
                      </path>

                      <path
                        d="M10 20V4">
                      </path>

                      <path
                        d="M16 20v-7">
                      </path>

                      <path
                        d="M22 20H2">
                      </path>

                    </svg>

                  }

                }

              </span>


              @if (!isCollapsed()) {

                <span class="nav-text">

                  {{ item.label }}

                </span>

              }


              @if (
                !isCollapsed() &&
                item.icon === 'alerts'
              ) {

                <span class="alert-indicator">

                  3

                </span>

              }

            </a>

          }

        </nav>

      </div>


      <!-- =========================
           AI CARD
      ========================== -->

      @if (
        !isCollapsed() &&
        getCurrentRole() === 'patient'
      ) {

        <div class="ai-card">

          <div class="ai-icon">

            <svg viewBox="0 0 24 24">

              <path
                d="M12 3v3">
              </path>

              <path
                d="M12 18v3">
              </path>

              <path
                d="M3 12h3">
              </path>

              <path
                d="M18 12h3">
              </path>

              <circle
                cx="12"
                cy="12"
                r="4">
              </circle>

            </svg>

          </div>

          <strong>
            AI Health Assistant
          </strong>

          <p>
            Get intelligent insights about
            your health symptoms.
          </p>

          <a routerLink="/intake">

            Start assessment

            <svg viewBox="0 0 24 24">

              <path d="M5 12h14"></path>

              <path
                d="m13 6 6 6-6 6">
              </path>

            </svg>

          </a>

        </div>

      }


      <!-- =========================
           USER
      ========================== -->

      <div class="sidebar-footer">

        <div class="user-card">

          <div class="avatar">

            {{ userInitials() }}

          </div>


          @if (!isCollapsed()) {

            <div class="user-details">

              <strong>

                {{
                  getUserDisplayName()
                }}

              </strong>

              <span>

                {{
                  getRoleDisplayName()
                }}

              </span>

            </div>


            <button
              type="button"
              class="logout-icon"
              (click)="logout()"
              aria-label="Sign out">

              <svg viewBox="0 0 24 24">

                <path
                  d="M10 17l5-5-5-5">
                </path>

                <path
                  d="M15 12H3">
                </path>

                <path
                  d="M15 3h4
                     a2 2 0 0 1 2 2v14
                     a2 2 0 0 1-2 2h-4">
                </path>

              </svg>

            </button>

          }

        </div>


        @if (isCollapsed()) {

          <button
            type="button"
            class="collapsed-logout"
            (click)="logout()"
            title="Sign out">

            <svg viewBox="0 0 24 24">

              <path
                d="M10 17l5-5-5-5">
              </path>

              <path
                d="M15 12H3">
              </path>

              <path
                d="M15 3h4
                   a2 2 0 0 1 2 2v14
                   a2 2 0 0 1-2 2h-4">
              </path>

            </svg>

          </button>

        }

      </div>

    </aside>

  `,

  styleUrls: [
    './sidebar.scss'
  ]

})

export class SidebarComponent {

  authService = inject(AuthService);

  private router = inject(Router);


  isCollapsed =
    signal<boolean>(false);


  toggleCollapse(): void {

    this.isCollapsed.update(
      value => !value
    );

  }


  getCurrentRole(): string {

    return (
      this.authService
        .currentUser()
        ?.role || 'patient'
    );

  }


  getUserDisplayName(): string {

    const user =
      this.authService.currentUser();

    if (!user) {

      return 'Patient';

    }

    const fullName =
      `${user.firstName || ''} ${user.lastName || ''}`
        .trim();

    return fullName || 'Patient';

  }


  getRoleDisplayName(): string {

    const role =
      this.getCurrentRole();

    if (role === 'doctor') {

      return 'Healthcare Professional';

    }

    if (role === 'admin') {

      return 'Administrator';

    }

    return 'Patient';

  }


  userInitials(): string {

    const user =
      this.authService.currentUser();

    if (!user) {

      return 'P';

    }

    const first =
      user.firstName?.charAt(0) || '';

    const last =
      user.lastName?.charAt(0) || '';

    return (
      first + last
    ).toUpperCase() || 'P';

  }


  logout(): void {

    this.authService.logout();

    this.router.navigate(['/']);

  }


  getMenuItems(): MenuItem[] {

    const role =
      this.getCurrentRole();


    const patientMenu:
      MenuItem[] = [

      {
        label: 'Dashboard',
        route: '/patient-dashboard',
        icon: 'dashboard'
      },

      {
        label: 'AI Health Assessment',
        route: '/intake',
        icon: 'assessment'
      },

      {
        label: 'Triage Result',
        route: '/triage',
        icon: 'triage'
      },

      {
        label: 'Medical History',
        route: '/history',
        icon: 'history'
      },

      {
        label: 'Profile',
        route: '/profile',
        icon: 'profile'
      }

    ];


    const doctorMenu:
      MenuItem[] = [

      {
        label: 'Dashboard',
        route: '/doctor-dashboard',
        icon: 'dashboard'
      },

      {
        label: 'Appointments',
        route: '/doctor-dashboard',
        icon: 'appointments'
      },

      {
        label: 'Patient Queue',
        route: '/doctor-dashboard',
        icon: 'patients'
      },

      {
        label: 'AI Triage Alerts',
        route: '/doctor-dashboard',
        icon: 'alerts'
      }

    ];


    const adminMenu:
      MenuItem[] = [

      {
        label: 'Admin Dashboard',
        route: '/admin-dashboard',
        icon: 'dashboard'
      },

      {
        label: 'User Management',
        route: '/admin-dashboard',
        icon: 'users'
      },

      {
        label: 'Doctor Management',
        route: '/admin-dashboard',
        icon: 'doctors'
      },

      {
        label: 'Analytics',
        route: '/admin-dashboard',
        icon: 'analytics'
      }

    ];


    if (role === 'doctor') {

      return doctorMenu;

    }


    if (role === 'admin') {

      return adminMenu;

    }


    return patientMenu;

  }

}