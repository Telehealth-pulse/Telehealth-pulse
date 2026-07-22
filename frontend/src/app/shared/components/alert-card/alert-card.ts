import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CriticalAlert } from '../../../core/models/doctor.models';

@Component({
  selector: 'app-alert-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class.border-red-500]="alert.status === 'pending'" [class.border-emerald-500]="alert.status === 'assigned'"
         class="bg-white dark:bg-slate-900 border-2 rounded-2xl p-5 shadow-md flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 transition-all animate-pulse-slow">
      <div class="space-y-1">
        <div class="flex items-center gap-2">
          <span class="px-2 py-0.5 bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 text-[10px] font-bold rounded uppercase tracking-wider animate-pulse">
            {{ alert.emergencyTier }}
          </span>
          <span class="text-xs text-slate-500 font-medium">{{ alert.time }}</span>
        </div>
        <h3 class="font-extrabold text-slate-800 dark:text-white text-base">
          {{ alert.patientName }} (Age: {{ alert.age }})
        </h3>
        <p class="text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
          <span class="font-bold text-slate-500 dark:text-slate-400">Symptoms:</span> {{ alert.symptoms }}
        </p>
        <p class="text-[11px] text-slate-500 font-mono">
          <span class="font-bold">Vitals:</span> {{ alert.vitalsSummary }}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto">
        <!-- Notify SMS Button -->
        <button (click)="notifySms.emit(alert)" [disabled]="alert.smsSent"
                [ngClass]="alert.smsSent ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600' : 'bg-amber-500 hover:bg-amber-600 text-white'"
                class="px-3 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-3.5 h-3.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a.75.75 0 0 1-1.074-.765 5.99 5.99 0 0 1 1.4-3.233C5.228 16.035 4.5 14.09 4.5 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
          </svg>
          {{ alert.smsSent ? 'SMS Sent (' + alert.smsStatus + ')' : 'Notify SMS' }}
        </button>

        <!-- Assign Doctor Button -->
        @if (alert.status !== 'assigned') {
          <button (click)="assign.emit(alert)" class="px-3 py-2 text-xs font-bold rounded-lg bg-primary-600 hover:bg-primary-700 text-white shadow-sm transition-all">
            Assign Doctor
          </button>
        } @else {
          <span class="px-3 py-2 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50 rounded-lg select-none">
            Assigned: {{ alert.assignedDoctorName }}
          </span>
        }

        <!-- Review Case -->
        <button (click)="review.emit(alert)" class="px-3 py-2 text-xs font-bold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          Review Case
        </button>
      </div>
    </div>
  `
})
export class AlertCardComponent {
  @Input() alert!: CriticalAlert;
  @Output() notifySms = new EventEmitter<CriticalAlert>();
  @Output() assign = new EventEmitter<CriticalAlert>();
  @Output() review = new EventEmitter<CriticalAlert>();
}
