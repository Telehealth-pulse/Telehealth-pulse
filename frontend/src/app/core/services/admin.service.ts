import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdminDashboardStats, SystemHealth, AuditLog } from '../models/admin.models';
import { User } from '../models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private readonly http = inject(HttpClient);

  getDashboardStats(): Observable<AdminDashboardStats> {
    return this.http.get<AdminDashboardStats>('/api/admin/dashboard');
  }

  getSystemHealth(): Observable<SystemHealth> {
    return this.http.get<SystemHealth>('/api/admin/system-health');
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('/api/admin/users');
  }

  deleteUser(userId: string): Observable<{ success: boolean }> {
    return this.http.delete<{ success: boolean }>(`/api/admin/users/${userId}`);
  }

  updateUserRole(userId: string, role: string): Observable<User> {
    return this.http.post<User>(`/api/admin/users/${userId}/role`, { role });
  }

  getAuditLogs(): Observable<AuditLog[]> {
    return this.http.get<AuditLog[]>('/api/admin/audit-logs');
  }
}
