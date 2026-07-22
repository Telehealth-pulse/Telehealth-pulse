import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DoctorService } from '../../../core/services/doctor.service';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { CriticalAlert } from '../../../core/models/doctor.models';
import { User } from '../../../core/models/auth.models';
import { AlertCardComponent } from '../../../shared/components/alert-card/alert-card';

@Component({
  selector: 'app-doctor-alerts',
  standalone: true,
  imports: [CommonModule, AlertCardComponent],
  template: `
    <div class="space-y-6 animate-fade-in select-none">
      
      <!-- Top actions banner -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 class="text-2xl font-black text-slate-900 dark:text-white font-display flex items-center gap-2">
            <span class="w-3.5 h-3.5 bg-red-500 rounded-full animate-ping"></span>
            Critical Emergency alerts Queue
          </h2>
          <p class="text-xs text-slate-500">Real-time alerts for incoming Tier 1 Emergent patient intakes.</p>
        </div>
        <div class="flex gap-2">
          <button (click)="loadAlerts()" class="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-350 text-xs font-semibold rounded-xl hover:bg-slate-200 transition-colors">
            Refresh Queue
          </button>
        </div>
      </div>

      <!-- Critical alerts List -->
      <div class="space-y-4">
        @if (alerts().length > 0) {
          @for (alert of alerts(); track alert.id) {
            <app-alert-card [alert]="alert"
                            (notifySms)="onNotifySms($event)"
                            (assign)="onOpenAssign($event)"
                            (review)="onReviewCase($event)">
            </app-alert-card>
          }
        } @else {
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-12 rounded-3xl text-center shadow-sm space-y-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12 text-slate-300 mx-auto">
              <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
            <h4 class="font-bold text-slate-700 dark:text-white text-sm">Emergency Alert Queue Clear</h4>
            <p class="text-xs text-slate-500 max-w-xs mx-auto">No unassigned Tier-1 Resuscitation cases are currently pending.</p>
          </div>
        }
      </div>

      <!-- Assign Doctor Modal Dialog (Custom popup for layout completeness) -->
      @if (activeAssignAlert()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4">
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl animate-fade-in space-y-4">
            <div>
              <h3 class="font-extrabold text-slate-800 dark:text-white text-base">Assign Physician</h3>
              <p class="text-xs text-slate-550 text-slate-500">Choose an available clinician to assign to {{ activeAssignAlert()?.patientName }}.</p>
            </div>
            
            <div class="space-y-2 max-h-60 overflow-y-auto">
              @for (doc of doctorsList(); track doc.id) {
                <div (click)="assignDoctorToAlert(doc)"
                     class="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-850 hover:bg-primary-50/50 dark:hover:bg-primary-950/20 hover:border-primary-200 cursor-pointer transition-all">
                  <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-400 to-primary-500 flex items-center justify-center font-bold text-white text-xs">
                    {{ doc.firstName.charAt(0) }}{{ doc.lastName.charAt(0) }}
                  </div>
                  <div class="min-w-0">
                    <h4 class="text-xs font-bold text-slate-800 dark:text-white">Dr. {{ doc.firstName }} {{ doc.lastName }}</h4>
                    <p class="text-[10px] text-slate-400">{{ doc.specialty }}</p>
                  </div>
                </div>
              }
            </div>

            <div class="flex justify-end pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <button (click)="activeAssignAlert.set(null)" class="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg hover:bg-slate-200 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      }

    </div>
  `
})
export class DoctorAlertsComponent implements OnInit {
  private doctorService = inject(DoctorService);
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  alerts = signal<CriticalAlert[]>([]);
  doctorsList = signal<User[]>([]);
  activeAssignAlert = signal<CriticalAlert | null>(null);

  ngOnInit() {
    this.loadAlerts();
    this.loadDoctors();
  }

  loadAlerts() {
    this.doctorService.getCriticalAlerts().subscribe(res => {
      // Pull alerts from dynamic db state
      const dbAlerts = localStorage.getItem('db_alerts');
      if (dbAlerts) {
        this.alerts.set(JSON.parse(dbAlerts));
      } else {
        this.alerts.set(res);
      }
    });
  }

  loadDoctors() {
    // Fetch all doctor list from DB
    const dbUsers = localStorage.getItem('db_users');
    if (dbUsers) {
      const parsed = JSON.parse(dbUsers) as User[];
      this.doctorsList.set(parsed.filter(u => u.role === 'doctor'));
    }
  }

  onNotifySms(alert: CriticalAlert) {
    this.doctorService.triggerSmsAlert(alert.id).subscribe({
      next: (res) => {
        this.toastService.success(`SMS warning sent! Delivery status: ${res.status}`);
        this.loadAlerts();
      },
      error: () => {
        this.toastService.error('Failed to dispatch alert SMS.');
      }
    });
  }

  onOpenAssign(alert: CriticalAlert) {
    this.activeAssignAlert.set(alert);
  }

  assignDoctorToAlert(doc: User) {
    const alert = this.activeAssignAlert();
    if (!alert) return;

    this.doctorService.assignDoctor(alert.id, doc.id, `Dr. ${doc.firstName} ${doc.lastName}`).subscribe({
      next: () => {
        this.toastService.success(`Case assigned to Dr. ${doc.firstName} ${doc.lastName}!`);
        this.activeAssignAlert.set(null);
        this.loadAlerts();
      },
      error: () => {
        this.toastService.error('Assignment failed.');
      }
    });
  }

  onReviewCase(alert: CriticalAlert) {
    this.router.navigate(['/doctor/review', `rev-${alert.intakeFormId}`]);
  }
}
export type DoctorAlertsComponent = typeof DoctorAlertsComponent;
