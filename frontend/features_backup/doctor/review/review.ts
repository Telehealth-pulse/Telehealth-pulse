import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DoctorService } from '../../../core/services/doctor.service';
import { ToastService } from '../../../core/services/toast.service';
import { PatientReviewRequest } from '../../../core/models/doctor.models';
import { SeverityBadgeComponent } from '../../../shared/components/severity-badge/severity-badge';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner';

@Component({
  selector: 'app-doctor-review',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SeverityBadgeComponent, SpinnerComponent],
  template: `
    <div class="max-w-5xl mx-auto space-y-6 select-none animate-fade-in">
      
      <!-- Top Actions -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 class="text-2xl font-black text-slate-900 dark:text-white font-display">Clinician Patient Case Review</h2>
          <p class="text-xs text-slate-500">Examine patient intakes, vital thresholds, matching clinical files, and write prescriptions.</p>
        </div>
        <a routerLink="/doctor/dashboard" class="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
          &larr; Back to Dashboard
        </a>
      </div>

      @if (isLoading()) {
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-12 border border-slate-200 dark:border-slate-800 shadow-sm flex justify-center">
          <app-spinner message="Loading intake and AI diagnostic result files..."></app-spinner>
        </div>
      } @else if (reviewData()) {
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <!-- LEFT: Patient Details & Vitals -->
          <div class="space-y-6 lg:col-span-1">
            <!-- Patient Stats -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Patient Information</span>
              <div class="space-y-1">
                <h3 class="font-extrabold text-slate-800 dark:text-white text-base">
                  {{ reviewData()?.intakeForm?.patientName }}
                </h3>
                <p class="text-xs text-slate-500 capitalize">
                  Age: {{ reviewData()?.intakeForm?.age }} | Gender: {{ reviewData()?.intakeForm?.gender }}
                </p>
                <p class="text-xs text-slate-550 text-slate-500">
                  Phone: {{ reviewData()?.intakeForm?.phoneNumber }}
                </p>
              </div>

              <div class="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Medical History Summary</span>
                <p class="text-xs text-slate-650 dark:text-slate-350 leading-relaxed font-semibold">
                  {{ reviewData()?.intakeForm?.medicalHistory }}
                </p>
              </div>
            </div>

            <!-- Vitals Grid -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Diagnostic Vitals</span>
              
              <div class="grid grid-cols-2 gap-3 text-center">
                <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span class="text-[9px] text-slate-400 font-bold block uppercase">Body Temp</span>
                  <span class="text-sm font-black text-slate-850 dark:text-slate-150">
                    {{ reviewData()?.intakeForm?.vitals?.temperature || '--' }} °F
                  </span>
                </div>
                <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span class="text-[9px] text-slate-400 font-bold block uppercase">BP (Sys/Dias)</span>
                  <span class="text-sm font-black text-slate-850 dark:text-slate-150">
                    {{ reviewData()?.intakeForm?.vitals?.bloodPressureSys || '--' }}/{{ reviewData()?.intakeForm?.vitals?.bloodPressureDias || '--' }}
                  </span>
                </div>
                <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span class="text-[9px] text-slate-400 font-bold block uppercase">Pulse Rate</span>
                  <span class="text-sm font-black text-slate-850 dark:text-slate-150">
                    {{ reviewData()?.intakeForm?.vitals?.pulseRate || '--' }} bpm
                  </span>
                </div>
                <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span class="text-[9px] text-slate-400 font-bold block uppercase">Pain Index</span>
                  <span class="text-sm font-black text-slate-850 dark:text-slate-150">
                    {{ reviewData()?.intakeForm?.vitals?.painScale }}/10
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT: AI Analysis & Prescription Forms -->
          <div class="lg:col-span-2 space-y-6">
            <!-- AI Assessment Card -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div class="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
                <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">AI Symptom Analysis</span>
                <app-severity-badge [severity]="reviewData()?.triageResult?.severity || 'low'"></app-severity-badge>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span class="font-bold text-slate-400">Emergency Classification:</span>
                  <p class="text-slate-800 dark:text-white font-extrabold mt-0.5">
                    {{ reviewData()?.triageResult?.emergencyTier }}
                  </p>
                </div>
                <div>
                  <span class="font-bold text-slate-400">Urgency score Index:</span>
                  <p class="text-slate-800 dark:text-white font-extrabold mt-0.5">
                    {{ reviewData()?.triageResult?.urgencyScore }}% Urgent
                  </p>
                </div>
              </div>

              <div class="space-y-1.5 pt-2 text-xs">
                <span class="font-bold text-slate-400">Symptoms Text Detail:</span>
                <p class="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 leading-relaxed font-semibold italic text-slate-700 dark:text-slate-350">
                  "{{ reviewData()?.intakeForm?.symptoms }}"
                </p>
              </div>

              <div class="space-y-2 pt-2 text-xs">
                <span class="font-bold text-slate-400 block">Suggested Clinical Direction:</span>
                <span class="font-extrabold text-primary-500 block leading-snug">
                  {{ reviewData()?.triageResult?.suggestedAction }}
                </span>
              </div>
            </div>

            <!-- Doctor Decision Input (Form) -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-md">
              <h3 class="font-bold text-slate-850 dark:text-white text-base pb-3 border-b border-slate-100 dark:border-slate-800">Clinician Diagnostics & Action</h3>
              
              <form [formGroup]="reviewForm" (ngSubmit)="onSubmit('approved')" class="space-y-5 mt-4">
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Physician Diagnosis & Clinical Notes</label>
                  <textarea formControlName="doctorNotes" rows="3" placeholder="Enter clinical assessment notes..."
                            class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-xs transition-all"></textarea>
                  @if (reviewForm.get('doctorNotes')?.touched && reviewForm.get('doctorNotes')?.errors?.['required']) {
                    <span class="text-rose-500 text-[10px] font-semibold block mt-1">Diagnosis notes are required to resolve case.</span>
                  }
                </div>

                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Prescription issued (Optional)</label>
                  <input type="text" formControlName="prescription" placeholder="e.g. Lisinopril 10mg - Oral once daily"
                         class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-xs transition-all" />
                </div>

                <!-- Schedule appointment details (shows only if checked) -->
                <div class="flex items-center gap-2 py-1 select-none">
                  <input type="checkbox" id="sched" formControlName="needAppointment"
                         class="w-4 h-4 accent-primary-600 rounded cursor-pointer" />
                  <label for="sched" class="text-xs font-bold text-slate-650 dark:text-slate-350 cursor-pointer">
                    Schedule Follow-up Clinic Appointment
                  </label>
                </div>

                @if (reviewForm.get('needAppointment')?.value) {
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-2xl animate-fade-in text-xs">
                    <div>
                      <label class="block font-bold text-slate-500 mb-1.5">Appointment Date & Time</label>
                      <input type="datetime-local" formControlName="appointmentTime"
                             class="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-xs transition-all" />
                    </div>
                    <div>
                      <label class="block font-bold text-slate-500 mb-1.5">Consultation Type</label>
                      <select formControlName="appointmentType"
                              class="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-xs transition-all">
                        <option value="video">Video Call</option>
                        <option value="in-person">In-Person Visit</option>
                        <option value="follow-up">Follow-up check</option>
                      </select>
                    </div>
                  </div>
                }

                <!-- Actions buttons -->
                <div class="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap justify-between gap-4">
                  <button type="button" (click)="onSubmit('rejected')" [disabled]="reviewForm.invalid || isSaving"
                          class="px-6 py-2.5 border border-rose-300 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/10 text-xs font-semibold rounded-xl transition-all">
                    Reject / Discharge
                  </button>

                  <div class="flex gap-2 w-full sm:w-auto">
                    <button type="submit" [disabled]="reviewForm.invalid || isSaving"
                            class="w-full sm:w-auto px-8 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md shadow-emerald-500/10 transition-all flex items-center justify-center gap-1.5">
                      @if (isSaving) {
                        <div class="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      }
                      Approve & Dispatch
                    </button>
                  </div>
                </div>

              </form>
            </div>
          </div>

        </div>
      }
    </div>
  `
})
export class DoctorReviewComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private doctorService = inject(DoctorService);
  private toastService = inject(ToastService);

  reviewData = signal<PatientReviewRequest | null>(null);
  isLoading = signal<boolean>(true);
  isSaving = false;

  reviewForm: FormGroup = this.fb.group({
    doctorNotes: ['', Validators.required],
    prescription: [''],
    needAppointment: [false],
    appointmentTime: ['2026-07-17T10:00'],
    appointmentType: ['video']
  });

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.loadReview(id);
      }
    });
  }

  loadReview(requestId: string) {
    this.isLoading.set(true);
    this.doctorService.getPatientsForReview().subscribe({
      next: (list) => {
        const found = list.find(r => r.id === requestId);
        if (found) {
          this.reviewData.set(found);
          if (found.doctorNotes) {
            this.reviewForm.patchValue({
              doctorNotes: found.doctorNotes,
              prescription: found.prescription || ''
            });
          }
        }
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.toastService.error('Failed to load review case details.');
      }
    });
  }

  onSubmit(decision: 'approved' | 'rejected') {
    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    const val = this.reviewForm.value;
    const req = this.reviewData();

    if (!req) return;

    const payload = {
      id: req.id,
      status: val.needAppointment ? 'scheduled' as const : decision,
      doctorNotes: val.doctorNotes,
      prescription: val.prescription
    };

    // 1. Submit review notes
    this.doctorService.submitReview(payload).subscribe({
      next: () => {
        // 2. Schedule appointment if needed
        if (val.needAppointment && val.appointmentTime) {
          this.doctorService.scheduleAppointment({
            patientId: req.intakeForm.patientId,
            patientName: req.intakeForm.patientName,
            dateTime: val.appointmentTime,
            type: val.appointmentType,
            notes: val.doctorNotes
          }).subscribe();
        }

        this.isSaving = false;
        this.toastService.success(`Patient case reviewed and marked as ${payload.status}!`);
        this.router.navigate(['/doctor/dashboard']);
      },
      error: () => {
        this.isSaving = false;
        this.toastService.error('Failed to submit review notes.');
      }
    });
  }
}
export type DoctorReviewComponent = typeof DoctorReviewComponent;
