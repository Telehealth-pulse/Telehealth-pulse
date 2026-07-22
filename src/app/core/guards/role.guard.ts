import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/auth.models';

export const roleGuard = (allowedRoles: UserRole[]) => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const user = authService.currentUser();

    if (user && allowedRoles.includes(user.role)) {
      return true;
    }

    if (user) {
      // Redirect to their respective dashboard
      router.navigate([`/${user.role}/dashboard`]);
    } else {
      router.navigate(['/auth/login']);
    }
    return false;
  };
};
