import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IntakeForm } from '../../../core/models/patient.models';
import { StatusBadgeComponent } from '../status-badge/status-badge';
import { SeverityBadgeComponent } from '../severity-badge/severity-badge';

@Component({
  selector: 'app-patient-card',
  standalone: true,
  imports: [CommonModule, StatusBadgeComponent, SeverityBadgeComponent],
  template: `
    <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
      <div>
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="font-bold text-slate-800 dark:text-white text-base truncate">{{ patient.patientName }}</h3>
            <p class="text-xs text-slate-500">Age: {{ patient.age }} | Gender: {{ patient.gender }}</p>
          </div>
          <app-severity-badge [severity]="patient.vitals.severity || 'low'"></app-severity-badge>
        </div>
        
        <div class="mt-3">
          <span class="text-xs font-semibold text-slate-400 block">Symptoms Summary</span>
          <p class="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-0.5">
            {{ patient.symptoms }}
          </p>
        </div>

        <div class="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
          <div>
            <span class="text-[10px] text-slate-400 block font-semibold">BP (Sys)</span>
            <span class="text-xs font-bold text-slate-700 dark:text-slate-200">{{ patient.vitals.bloodPressureSys || '--' }} mmHg</span>
          </div>
          <div>
            <span class="text-[10px] text-slate-400 block font-semibold">Pulse</span>
            <span class="text-xs font-bold text-slate-700 dark:text-slate-200">{{ patient.vitals.pulseRate || '--' }} bpm</span>
          </div>
          <div>
            <span class="text-[10px] text-slate-400 block font-semibold">Pain Scale</span>
            <span class="text-xs font-bold text-slate-700 dark:text-slate-200">{{ patient.vitals.painScale }}/10</span>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
        <app-status-badge [status]="patient.status"></app-status-badge>
        <button (click)="action.emit(patient)" class="px-3 py-1.5 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-900/40 text-xs font-bold rounded-lg transition-colors">
          {{ actionText }}
        </button>
      </div>
    </div>
  `
})
export class PatientCardComponent {
  @Input() patient!: IntakeForm;
  @Input() actionText: string = 'Review';
  @Output() action = new EventEmitter<IntakeForm>();
}
