import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { IntakeService } from '../../../core/services/intake.service';
import { ToastService } from '../../../core/services/toast.service';
import { Appointment } from '../../../core/models/doctor.models';
import { IntakeForm } from '../../../core/models/patient.models';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge';
import { SeverityBadgeComponent } from '../../../shared/components/severity-badge/severity-badge';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, StatusBadgeComponent, SeverityBadgeComponent],
  template: `
    <div class="space-y-6 animate-fade-in select-none">
      
      <!-- Welcome Panel -->
      <div class="rounded-3xl bg-gradient-to-r from-primary-600 to-accent-500 p-6 sm:p-8 text-white relative overflow-hidden shadow-lg shadow-primary-500/10">
        <!-- Graphic -->
        <div class="absolute right-0 bottom-0 opacity-10 transform translate-y-6 translate-x-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-64 h-64">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
          </svg>
        </div>

        <div class="max-w-xl space-y-3 relative z-10">
          <h2 class="text-2xl sm:text-3xl font-black font-display">Hello, {{ authService.currentUser()?.firstName }}!</h2>
          <p class="text-sm text-primary-50 font-medium">
            Welcome to your TeleHealth Pulse workspace. File an intake form, assess symptoms with our AI, or review your historical timeline.
          </p>
          <div class="pt-2 flex flex-wrap gap-3">
            <a routerLink="/patient/intake" class="px-4 py-2 bg-white text-primary-600 font-bold rounded-xl text-xs hover:shadow-md hover:bg-slate-50 transition-all">
              + File Intake Form
            </a>
            <a routerLink="/patient/history" class="px-4 py-2 bg-primary-700/40 text-white border border-primary-500/35 font-bold rounded-xl text-xs hover:bg-primary-700/60 transition-all">
              View History
            </a>
          </div>
        </div>
      </div>

      <!-- Quick Stats & Emergency Call -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Health Status Card -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 class="font-bold text-slate-800 dark:text-white text-base">Current Health Profile</h3>
          @if (recentIntake()) {
            <div class="space-y-3">
              <div class="flex justify-between items-center">
                <span class="text-xs text-slate-500">AI Risk Rating</span>
                <app-severity-badge [severity]="recentIntake()?.vitals?.severity || 'low'"></app-severity-badge>
              </div>
              <div class="grid grid-cols-2 gap-2 text-center bg-slate-50 dark:bg-slate-900/50 p-3 rounded-2xl border border-slate-100 dark:border-slate-800/80">
                <div>
                  <span class="text-[10px] text-slate-400 font-bold block">BP (SYS)</span>
                  <span class="text-sm font-black text-slate-850 dark:text-slate-100">{{ recentIntake()?.vitals?.bloodPressureSys }} mmHg</span>
                </div>
                <div>
                  <span class="text-[10px] text-slate-400 font-bold block">Heart Rate</span>
                  <span class="text-sm font-black text-slate-850 dark:text-slate-100">{{ recentIntake()?.vitals?.pulseRate }} bpm</span>
                </div>
              </div>
              <p class="text-[11px] text-slate-500 leading-relaxed">
                Based on your triage submission on {{ recentIntake()?.createdAt | date:'shortDate' }}.
              </p>
            </div>
          } @else {
            <p class="text-xs text-slate-500">No triage vitals filed yet. Complete an intake form to map your status.</p>
          }
        </div>

        <!-- Appointments Card -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 class="font-bold text-slate-800 dark:text-white text-base">Next Appointment</h3>
          @if (nextAppointment()) {
            <div class="p-4 rounded-2xl bg-primary-50/50 dark:bg-primary-950/20 border border-primary-200/40 dark:border-primary-900/40 space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-xs font-bold text-primary-600 dark:text-primary-400 capitalize">
                  {{ nextAppointment()?.type }} Session
                </span>
                <span class="text-[10px] bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 font-bold px-2 py-0.5 rounded uppercase">
                  Confirmed
                </span>
              </div>
              <h4 class="font-bold text-slate-800 dark:text-white text-sm">
                {{ nextAppointment()?.doctorName }}
              </h4>
              <p class="text-xs text-slate-500">
                {{ nextAppointment()?.dateTime | date:'medium' }}
              </p>
            </div>
          } @else {
            <p class="text-xs text-slate-500">No upcoming clinic sessions scheduled.</p>
          }
        </div>

        <!-- EMERGENCY SOS CALL (WOW Feature) -->
        <div class="bg-rose-500/10 dark:bg-rose-950/20 rounded-3xl p-6 border border-rose-500/20 shadow-sm flex flex-col justify-between gap-4">
          <div>
            <h3 class="font-extrabold text-rose-600 dark:text-rose-400 text-base flex items-center gap-1.5 animate-pulse">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
              </svg>
              Clinical SOS Alert
            </h3>
            <p class="text-xs text-slate-600 dark:text-slate-350 mt-2 leading-relaxed">
              Facing severe symptoms? Click the button below. This will instantly push your patient profile and vitals into the critical doctor review queue and log an SMS warning.
            </p>
          </div>
          <button (click)="triggerSos()"
                  class="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs shadow-md shadow-red-500/20 transform hover:-translate-y-0.5 transition-all">
            Trigger Immediate SOS
          </button>
        </div>

      </div>

      <!-- Recent Submissions & Notifications -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Intake list -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 lg:col-span-2">
          <div class="flex justify-between items-center">
            <h3 class="font-bold text-slate-800 dark:text-white text-base">Recent Triage Reports</h3>
            <a routerLink="/patient/history" class="text-xs font-semibold text-primary-500 hover:text-primary-600">
              View All History
            </a>
          </div>

          @if (intakes().length > 0) {
            <div class="divide-y divide-slate-100 dark:divide-slate-800">
              @for (form of intakes(); track form.id) {
                <div class="py-4 flex justify-between items-center gap-4">
                  <div class="min-w-0">
                    <h4 class="font-bold text-slate-800 dark:text-white text-sm truncate">
                      {{ form.symptoms | slice:0:50 }}...
                    </h4>
                    <p class="text-xs text-slate-500 mt-1">
                      Submitted {{ form.createdAt | date:'mediumDate' }} | Duration: {{ form.duration }}
                    </p>
                  </div>
                  <div class="flex items-center gap-3">
                    <app-status-badge [status]="form.status"></app-status-badge>
                    <a [routerLink]="['/patient/triage-result', form.triageResultId || form.id]" class="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg hover:bg-slate-200 transition-colors">
                      View Triage
                    </a>
                  </div>
                </div>
              }
            </div>
          } @else {
            <p class="text-xs text-slate-500 py-4">No recent triage files found.</p>
          }
        </div>

        <!-- Notifications Feed -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 class="font-bold text-slate-800 dark:text-white text-base">Live Activity Feed</h3>
          <div class="space-y-4">
            @for (note of notifications(); track note.id) {
              <div class="flex items-start gap-3 text-xs">
                <div class="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0"></div>
                <div class="space-y-0.5">
                  <p class="font-semibold text-slate-800 dark:text-slate-200">{{ note.message }}</p>
                  <span class="text-[10px] text-slate-400">{{ note.time }}</span>
                </div>
              </div>
            }
          </div>
        </div>

      </div>

    </div>
  `
})
export class PatientDashboardComponent implements OnInit {
  authService = inject(AuthService);
  private doctorService = inject(DoctorService);
  private intakeService = inject(IntakeService);
  private toastService = inject(ToastService);

  intakes = signal<IntakeForm[]>([]);
  recentIntake = signal<IntakeForm | null>(null);
  nextAppointment = signal<Appointment | null>(null);

  notifications = signal<any[]>([
    { id: 1, message: 'AI Triage completed for your abdominal pain. Urgency: High (68%)', time: '1 day ago' },
    { id: 2, message: 'Dr. Sarah Jenkins approved your Cardiac Triage assessment.', time: '2 hours ago' },
    { id: 3, message: 'Follow-up appointment booked with Dr. Jenkins.', time: '1 hour ago' }
  ]);

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    // Load recent appointments
    this.doctorService.getAppointments().subscribe(apts => {
      const active = apts.filter(a => a.status === 'upcoming');
      if (active.length) this.nextAppointment.set(active[0]);
    });

    // Load recent intake forms
    this.intakeService.getHistory().subscribe(() => {
      // Pull raw intakes from in-memory localStorage db
      const rawIntakes = localStorage.getItem('db_intakes');
      if (rawIntakes) {
        const parsed = JSON.parse(rawIntakes) as IntakeForm[];
        const patientIntakes = parsed.filter(i => i.patientId === this.authService.currentUser()?.id);
        this.intakes.set(patientIntakes.slice(0, 3));
        if (patientIntakes.length) {
          this.recentIntake.set(patientIntakes[0]);
        }
      }
    });
  }

  triggerSos() {
    // Generate immediate emergency intake
    const mockSosIntake: Partial<IntakeForm> = {
      patientId: this.authService.currentUser()?.id || 'usr-1',
      patientName: `${this.authService.currentUser()?.firstName} ${this.authService.currentUser()?.lastName}`,
      age: 45,
      gender: 'male',
      phoneNumber: this.authService.currentUser()?.phoneNumber || '+1 (555) 123-4567',
      medicalHistory: 'Patient triggered SOS emergency button.',
      symptoms: 'SOS EMERGENCY ALARM: Severe cardiac/resuscitation distress flagged by patient.',
      duration: 'Acute',
      vitals: {
        temperature: 98.6,
        bloodPressureSys: 165,
        bloodPressureDias: 98,
        pulseRate: 110,
        painScale: 10,
        severity: 'critical'
      }
    };

    this.intakeService.submitIntake(mockSosIntake).subscribe({
      next: (res) => {
        this.toastService.warning('SOS Emergency Triggered! Clinic notifications dispatched, doctors assigned.');
        this.loadData();
        this.notifications.update(prev => [
          { id: Date.now(), message: 'SOS EMERGENCY TIER ALARM TRIGGERED.', time: 'Just now' },
          ...prev
        ]);
      },
      error: () => {
        this.toastService.error('SOS submit failed. Dial 911 immediately.');
      }
    });
  }
}
export type PatientDashboardComponent = typeof PatientDashboardComponent;
