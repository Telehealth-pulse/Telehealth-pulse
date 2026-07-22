import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../../../core/models/auth.models';

@Component({
  selector: 'app-doctor-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4 select-none">
      <div class="flex items-start gap-3">
        <div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-accent-500 to-primary-500 flex items-center justify-center font-bold text-white uppercase text-base shadow-sm">
          {{ initials() }}
        </div>
        <div class="min-w-0">
          <h3 class="font-bold text-slate-800 dark:text-white text-base truncate">Dr. {{ doctor.firstName }} {{ doctor.lastName }}</h3>
          <p class="text-xs text-primary-500 dark:text-primary-400 font-semibold">{{ doctor.specialty }}</p>
          <p class="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-3.5 h-3.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h18v3H3V3Z" />
            </svg>
            {{ doctor.clinicName || 'Pulse Triage Center' }}
          </p>
        </div>
      </div>

      <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
        <div class="flex items-center gap-1">
          <span class="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span>
          <span class="text-slate-500 dark:text-slate-400 font-medium">On-Duty</span>
        </div>
        <button (click)="action.emit(doctor)" class="px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-sm transition-colors">
          Assign
        </button>
      </div>
    </div>
  `
})
export class DoctorCardComponent {
  @Input() doctor!: User;
  @Output() action = new EventEmitter<User>();

  initials() {
    return (this.doctor.firstName.charAt(0) + this.doctor.lastName.charAt(0)).toUpperCase();
  }
}
