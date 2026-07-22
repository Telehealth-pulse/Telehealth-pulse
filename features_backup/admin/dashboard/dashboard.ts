import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../core/services/admin.service';
import { ToastService } from '../../../core/services/toast.service';
import { AdminDashboardStats, SystemHealth, AuditLog } from '../../../core/models/admin.models';
import { User, UserRole } from '../../../core/models/auth.models';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, SpinnerComponent],
  template: `
    <div class="space-y-6 animate-fade-in select-none">
      
      @if (isLoading()) {
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 flex justify-center">
          <app-spinner message="Querying platform analytics and server diagnostics..."></app-spinner>
        </div>
      } @else {
        <!-- Grid Counters -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Total Patients</span>
            <h2 class="text-3xl font-black text-slate-800 dark:text-white">{{ stats()?.totalPatients }}</h2>
          </div>
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Active Clinicians</span>
            <h2 class="text-3xl font-black text-slate-800 dark:text-white">{{ stats()?.totalDoctors }}</h2>
          </div>
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Today's Visits</span>
            <h2 class="text-3xl font-black text-slate-800 dark:text-white">{{ stats()?.todayVisits }}</h2>
          </div>
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Active SOS Cases</span>
            <h2 class="text-3xl font-black text-red-500">{{ stats()?.criticalCases }}</h2>
          </div>
        </div>

        <!-- System Health & storage Quota -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <!-- Diagnostics -->
          <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 lg:col-span-2">
            <h3 class="font-bold text-slate-850 dark:text-white text-base">Server Diagnostic Nodes</h3>
            
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div class="p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-2xl">
                <span class="text-[9px] text-slate-400 font-bold block uppercase">Core Rest API</span>
                <span class="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1 mt-1">
                  <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  Active
                </span>
              </div>
              <div class="p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-2xl">
                <span class="text-[9px] text-slate-400 font-bold block uppercase">Database Node</span>
                <span class="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1 mt-1">
                  <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  Active
                </span>
              </div>
              <div class="p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-2xl">
                <span class="text-[9px] text-slate-400 font-bold block uppercase">AI triage Matcher</span>
                <span class="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1 mt-1">
                  <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  Active
                </span>
              </div>
              <div class="p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-2xl">
                <span class="text-[9px] text-slate-400 font-bold block uppercase">SMS Alert Gate</span>
                <span class="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1 mt-1">
                  <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  Active
                </span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4 text-xs pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <div>
                <span class="text-slate-400 font-bold">System Uptime:</span>
                <span class="font-extrabold text-slate-700 dark:text-slate-200 ml-1.5">{{ health()?.uptimeDays }} Days</span>
              </div>
              <div>
                <span class="text-slate-400 font-bold">Average Latency:</span>
                <span class="font-extrabold text-slate-700 dark:text-slate-200 ml-1.5">{{ health()?.responseTimeMs }} ms</span>
              </div>
            </div>
          </div>

          <!-- Storage Meter -->
          <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 class="font-bold text-slate-850 dark:text-white text-base">Media Storage Usage</h3>
            <div class="space-y-2 pt-2">
              <div class="flex justify-between text-xs font-bold">
                <span class="text-slate-400">Capacity Used</span>
                <span class="text-slate-800 dark:text-white">{{ stats()?.storageUsagePct }}%</span>
              </div>
              <div class="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-primary-500 to-accent-400 rounded-full"
                     [style.width.%]="stats()?.storageUsagePct"></div>
              </div>
              <p class="text-[10px] text-slate-500 leading-normal font-semibold">
                {{ stats()?.storageUsedGB }} GB Used out of {{ stats()?.storageTotalGB }} GB Total Quota.
              </p>
            </div>
          </div>
        </div>

        <!-- User Accounts Management Panel -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 class="font-bold text-slate-850 dark:text-white text-base">User Directory Administration</h3>
          
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                  <th class="py-3 px-4">Name</th>
                  <th class="py-3 px-4">Email</th>
                  <th class="py-3 px-4">Contact</th>
                  <th class="py-3 px-4">Security Role</th>
                  <th class="py-3 px-4 text-right">Delete Account</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800/80">
                @for (user of usersList(); track user.id) {
                  <tr class="hover:bg-slate-50/50 dark:hover:bg-slate-850/30 transition-colors">
                    <td class="py-3 px-4 font-bold text-slate-850 dark:text-slate-200">
                      {{ user.firstName }} {{ user.lastName }}
                    </td>
                    <td class="py-3 px-4 text-slate-500">{{ user.email }}</td>
                    <td class="py-3 px-4 text-slate-500">{{ user.phoneNumber || '--' }}</td>
                    <td class="py-3 px-4">
                      <select [value]="user.role"
                              (change)="changeUserRole(user.id, $event)"
                              class="px-2 py-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-bold rounded-lg text-xs focus:outline-none">
                        <option value="patient">Patient</option>
                        <option value="doctor">Doctor</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td class="py-3 px-4 text-right">
                      <button (click)="deleteUserAccount(user.id)" class="text-rose-500 hover:text-rose-700 font-bold text-xs">
                        Remove User
                      </button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

        <!-- Audit Trail Logs -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 class="font-bold text-slate-850 dark:text-white text-base">Security Audit Logs</h3>
          
          <div class="space-y-3">
            @for (log of auditLogs(); track log.id) {
              <div class="p-3 bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-xs">
                <div class="space-y-0.5">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-bold text-slate-800 dark:text-white">{{ log.action }}</span>
                    <span class="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold px-1.5 py-0.5 rounded">
                      User: {{ log.userName }} ({{ log.userRole }})
                    </span>
                  </div>
                  <p class="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">{{ log.details }}</p>
                </div>
                
                <div class="text-right text-[10px] text-slate-400 font-semibold space-y-0.5 flex-shrink-0">
                  <p>{{ log.timestamp | date:'medium' }}</p>
                  <p>IP: {{ log.ipAddress }}</p>
                </div>
              </div>
            }
          </div>
        </div>
      }

    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService);
  private toastService = inject(ToastService);

  stats = signal<AdminDashboardStats | null>(null);
  health = signal<SystemHealth | null>(null);
  usersList = signal<User[]>([]);
  auditLogs = signal<AuditLog[]>([]);
  isLoading = signal<boolean>(true);

  ngOnInit() {
    this.loadAdminData();
  }

  loadAdminData() {
    this.isLoading.set(true);
    this.adminService.getDashboardStats().subscribe(stats => this.stats.set(stats));
    this.adminService.getSystemHealth().subscribe(health => this.health.set(health));
    this.adminService.getUsers().subscribe(users => {
      // Pull dynamic db users
      const dbUsers = localStorage.getItem('db_users');
      this.usersList.set(dbUsers ? JSON.parse(dbUsers) : users);
    });
    this.adminService.getAuditLogs().subscribe(logs => {
      const dbLogs = localStorage.getItem('db_auditLogs');
      this.auditLogs.set(dbLogs ? JSON.parse(dbLogs) : logs);
      this.isLoading.set(false);
    });
  }

  changeUserRole(userId: string, event: Event) {
    const select = event.target as HTMLSelectElement;
    const newRole = select.value as UserRole;

    this.adminService.updateUserRole(userId, newRole).subscribe({
      next: () => {
        this.toastService.success(`User role updated to ${newRole}!`);
        this.loadAdminData();
      },
      error: () => {
        this.toastService.error('Role update failed.');
      }
    });
  }

  deleteUserAccount(userId: string) {
    if (confirm('Are you sure you want to remove this user account?')) {
      this.adminService.deleteUser(userId).subscribe({
        next: () => {
          this.toastService.success('User account removed.');
          this.loadAdminData();
        },
        error: () => {
          this.toastService.error('Failed to remove user account.');
        }
      });
    }
  }
}
export type AdminDashboardComponent = typeof AdminDashboardComponent;
