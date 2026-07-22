import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { DoctorService } from '../../../core/services/auth.service'; // wait, doctor service is in core/services/doctor.service
import { DoctorService as CoreDoctorService } from '../../../core/services/doctor.service';
import { DoctorDashboardStats, PatientReviewRequest, CriticalAlert } from '../../../core/models/doctor.models';
import { ChartComponent } from '../../../shared/components/charts/charts';
import { SeverityBadgeComponent } from '../../../shared/components/severity-badge/severity-badge';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ChartComponent, SeverityBadgeComponent, StatusBadgeComponent],
  template: `
    <div class="space-y-6 animate-fade-in select-none">
      
      <!-- Grid Stats Counters -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Card 1: Today's Patients -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
          <div class="flex items-center justify-between text-slate-400">
            <span class="text-[10px] uppercase font-bold tracking-wider">Today's Patients</span>
            <div class="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0 1 10.089 20c-2.202 0-4.28-.625-6.05-1.724A3.625 3.625 0 0 1 6 15h8a3.625 3.625 0 0 1 1 4.128ZM10 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
              </svg>
            </div>
          </div>
          <h2 class="text-3xl font-black text-slate-800 dark:text-white">{{ stats().todayPatients }}</h2>
        </div>

        <!-- Card 2: Critical Alerts -->
        <a routerLink="/doctor/alerts" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3 hover:shadow-md hover:border-red-300 dark:hover:border-red-900 transition-all block">
          <div class="flex items-center justify-between text-rose-500">
            <span class="text-[10px] uppercase font-bold tracking-wider">Critical Alerts</span>
            <div class="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center justify-center animate-pulse">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
              </svg>
            </div>
          </div>
          <h2 class="text-3xl font-black text-rose-600 dark:text-rose-400">{{ stats().criticalAlerts }}</h2>
        </a>

        <!-- Card 3: Pending Reviews -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
          <div class="flex items-center justify-between text-slate-400">
            <span class="text-[10px] uppercase font-bold tracking-wider">Pending Reviews</span>
            <div class="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
          </div>
          <h2 class="text-3xl font-black text-slate-800 dark:text-white">{{ stats().pendingReviews }}</h2>
        </div>

        <!-- Card 4: Completed Reviews -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
          <div class="flex items-center justify-between text-slate-400">
            <span class="text-[10px] uppercase font-bold tracking-wider">Completed Reviews</span>
            <div class="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </div>
          </div>
          <h2 class="text-3xl font-black text-slate-800 dark:text-white">{{ stats().completedReviews }}</h2>
        </div>
      </div>

      <!-- Charts Visualization Block -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Case Load Graph -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 lg:col-span-2">
          <div class="flex justify-between items-center">
            <h3 class="font-bold text-slate-850 dark:text-white text-base">Clinic Triage Volume (Weekly)</h3>
            <span class="text-xs text-slate-400 font-semibold">Triage Intakes count</span>
          </div>
          <app-chart type="line" [data]="[12, 35, 24, 75, 42, 60, 94]" [labels]="['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']"></app-chart>
        </div>

        <!-- Triage Classification Ratio -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div class="flex justify-between items-center">
            <h3 class="font-bold text-slate-850 dark:text-white text-base">Cases Severity Allocation</h3>
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">AI Classification</span>
          </div>
          <app-chart type="donut" [data]="[8, 12, 25, 40]" [labels]="['Critical', 'High', 'Medium', 'Low']" [colors]="['#ef4444', '#f97316', '#eab308', '#10b981']"></app-chart>
        </div>
      </div>

      <!-- Pending Patient Reviews Table -->
      <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
        <div class="flex justify-between items-center">
          <h3 class="font-bold text-slate-850 dark:text-white text-base">Patient Review Queue</h3>
          <span class="text-xs text-slate-500 font-medium">Pending clinician assessments</span>
        </div>

        @if (pendingReviews().length > 0) {
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                  <th class="py-3 px-4">Patient Name</th>
                  <th class="py-3 px-4">Age / Gender</th>
                  <th class="py-3 px-4">Urgency Score</th>
                  <th class="py-3 px-4">Primary Symptoms</th>
                  <th class="py-3 px-4">Severity Tier</th>
                  <th class="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800/80">
                @for (req of pendingReviews(); track req.id) {
                  <tr class="hover:bg-slate-50/50 dark:hover:bg-slate-850/30 transition-colors">
                    <td class="py-4 px-4 font-bold text-slate-800 dark:text-white">
                      {{ req.intakeForm.patientName }}
                    </td>
                    <td class="py-4 px-4 text-slate-500 capitalize">
                      {{ req.intakeForm.age }} / {{ req.intakeForm.gender }}
                    </td>
                    <td class="py-4 px-4">
                      <div class="flex items-center gap-1.5 font-black" [ngClass]="scoreColor(req.triageResult.severity)">
                        <span class="w-2.5 h-2.5 rounded-full" [style.background-color]="scoreColorHex(req.triageResult.severity)"></span>
                        {{ req.triageResult.urgencyScore }}%
                      </div>
                    </td>
                    <td class="py-4 px-4 text-slate-650 dark:text-slate-300 max-w-[200px] truncate">
                      {{ req.intakeForm.symptoms }}
                    </td>
                    <td class="py-4 px-4">
                      <app-severity-badge [severity]="req.triageResult.severity"></app-severity-badge>
                    </td>
                    <td class="py-4 px-4 text-right">
                      <button (click)="openReview(req.id)" class="px-3.5 py-2 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-all shadow-sm">
                        Review Case
                      </button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        } @else {
          <p class="text-xs text-slate-500 py-6 text-center">No pending case reviews in queue.</p>
        }
      </div>

    </div>
  `
})
export class DoctorDashboardComponent implements OnInit {
  private doctorService = inject(CoreDoctorService);
  private router = inject(Router);

  stats = signal<DoctorDashboardStats>({ todayPatients: 0, criticalAlerts: 0, pendingReviews: 0, completedReviews: 0 });
  pendingReviews = signal<PatientReviewRequest[]>([]);

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.doctorService.getDashboardStats().subscribe(res => this.stats.set(res));
    this.doctorService.getPatientsForReview().subscribe(reviews => {
      // Filter out only pending cases to review
      const pending = reviews.filter(r => r.status === 'pending' || r.intakeForm.status === 'pending' || r.intakeForm.status === 'critical');
      this.pendingReviews.set(pending);
    });
  }

  openReview(requestId: string) {
    this.router.navigate(['/doctor/review', requestId]);
  }

  scoreColor(severity: string) {
    switch (severity.toLowerCase()) {
      case 'critical': return 'text-red-500';
      case 'high': return 'text-orange-500';
      case 'medium': return 'text-yellow-600 dark:text-yellow-400';
      case 'low':
      default: return 'text-emerald-500';
    }
  }

  scoreColorHex(severity: string) {
    switch (severity.toLowerCase()) {
      case 'critical': return '#ef4444';
      case 'high': return '#f97316';
      case 'medium': return '#eab308';
      case 'low':
      default: return '#10b981';
    }
  }
}
export type DoctorDashboardComponent = typeof DoctorDashboardComponent;
