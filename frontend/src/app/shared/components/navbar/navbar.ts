import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class NavbarComponent {

  authService = inject(AuthService);
  private router = inject(Router);

  mobileMenuOpen = signal(false);

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(value => !value);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  scrollTo(sectionId: string): void {

    this.closeMobileMenu();

    if (this.router.url !== '/') {

      this.router.navigate(['/']).then(() => {

        setTimeout(() => {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
        }, 100);

      });

      return;
    }

    document
      .getElementById(sectionId)
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
  }

  getDashboardRoute(): string {

    const role = this.authService.currentUser()?.role
      ?.toLowerCase();

    switch (role) {

      case 'patient':
        return '/patient-dashboard';

      case 'doctor':
        return '/doctor-dashboard';

      case 'admin':
        return '/admin-dashboard';

      default:
        return '/';
    }
  }

  logout(): void {

    this.authService.logout();

    this.closeMobileMenu();

    this.router.navigate(['/']);
  }
}