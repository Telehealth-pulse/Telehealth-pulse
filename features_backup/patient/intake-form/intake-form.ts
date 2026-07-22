import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IntakeService } from '../../../core/services/intake.service';
import { ToastService } from '../../../core/services/toast.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-intake-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-3xl mx-auto space-y-6 select-none animate-fade-in">
      <!-- Title -->
      <div>
        <h2 class="text-2xl font-black text-slate-900 dark:text-white font-display">Smart Patient Intake Form</h2>
        <p class="text-xs text-slate-505 text-slate-500">Provide medical parameters to retrieve immediate AI clinical triage classification.</p>
      </div>

      <!-- Progress Stepper -->
      <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
        <div class="flex items-center justify-between text-xs font-bold text-slate-400">
          @for (step of steps; track step; let idx = $index) {
            <div class="flex items-center gap-1.5" [class.text-primary-600]="currentStep() >= idx" [class.dark:text-primary-400]="currentStep() >= idx">
              <span [class.bg-primary-600]="currentStep() >= idx" [class.text-white]="currentStep() >= idx"
                    class="w-6 h-6 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-[10px]">
                {{ idx + 1 }}
              </span>
              <span class="hidden sm:inline">{{ step }}</span>
            </div>
            @if (idx < 4) {
              <div class="flex-grow h-[2px] bg-slate-100 dark:bg-slate-800 mx-2" [class.bg-primary-500]="currentStep() > idx"></div>
            }
          }
        </div>
      </div>

      <!-- Main Form Container -->
      <form [formGroup]="intakeForm" (ngSubmit)="onSubmit()"
            class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md transition-colors duration-300">
        
        <!-- STEP 1: Personal Details -->
        @if (currentStep() === 0) {
          <div class="space-y-5 animate-fade-in" formGroupName="personal">
            <h3 class="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">1. Personal Profile Parameters</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Age</label>
                <input type="number" formControlName="age"
                       class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
                @if (intakeForm.get('personal.age')?.touched && intakeForm.get('personal.age')?.errors?.['required']) {
                  <span class="text-rose-500 text-[10px] font-semibold block mt-1">Age is required.</span>
                }
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Gender</label>
                <select formControlName="gender"
                        class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other / Prefer not to say</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Mobile Phone Number (SMS alerts)</label>
              <input type="text" formControlName="phoneNumber" placeholder="+1 (555) 000-0000"
                     class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
              @if (intakeForm.get('personal.phoneNumber')?.touched && intakeForm.get('personal.phoneNumber')?.errors?.['required']) {
                <span class="text-rose-500 text-[10px] font-semibold block mt-1">Phone number is required.</span>
              }
            </div>
          </div>
        }

        <!-- STEP 2: Medical History -->
        @if (currentStep() === 1) {
          <div class="space-y-5 animate-fade-in">
            <h3 class="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">2. Medical History / Pre-existing Conditions</h3>
            <div>
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Background Medical Notes</label>
              <textarea formControlName="medicalHistory" rows="5" placeholder="Specify background issues (e.g. Hypertension, Allergies, Asthma) or write 'None'"
                        class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all"></textarea>
              @if (intakeForm.get('medicalHistory')?.touched && intakeForm.get('medicalHistory')?.errors?.['required']) {
                <span class="text-rose-500 text-[10px] font-semibold block mt-1">Medical history context is required (write 'None' if applicable).</span>
              }
            </div>
          </div>
        }

        <!-- STEP 3: Symptoms -->
        @if (currentStep() === 2) {
          <div class="space-y-5 animate-fade-in" formGroupName="symptomDetails">
            <h3 class="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">3. Active Somatic Symptoms</h3>
            <div>
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Describe What You Feel</label>
              <textarea formControlName="symptoms" rows="4" placeholder="Detail your symptoms fully..."
                        class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all"></textarea>
              @if (intakeForm.get('symptomDetails.symptoms')?.touched && intakeForm.get('symptomDetails.symptoms')?.errors?.['required']) {
                <span class="text-rose-500 text-[10px] font-semibold block mt-1">Please provide symptom descriptions.</span>
              }
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Symptom Duration</label>
                <input type="text" formControlName="duration" placeholder="e.g. 3 hours, 2 days"
                       class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
                @if (intakeForm.get('symptomDetails.duration')?.touched && intakeForm.get('symptomDetails.duration')?.errors?.['required']) {
                  <span class="text-rose-500 text-[10px] font-semibold block mt-1">Symptom duration is required.</span>
                }
              </div>
              
              <!-- Pain Slider (Interactive UI) -->
              <div>
                <div class="flex justify-between items-center mb-2">
                  <label class="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Pain Scale Rating</label>
                  <span class="text-xs font-extrabold" [ngClass]="painColor()">{{ intakeForm.get('symptomDetails.painScale')?.value }}/10</span>
                </div>
                <input type="range" min="0" max="10" step="1" formControlName="painScale"
                       class="w-full accent-primary-600 h-2 bg-slate-100 rounded-lg cursor-pointer dark:bg-slate-800" />
                <div class="flex justify-between text-[10px] text-slate-400 font-bold mt-1 uppercase">
                  <span>None (0)</span>
                  <span>Moderate (5)</span>
                  <span>Severe (10)</span>
                </div>
              </div>
            </div>
          </div>
        }

        <!-- STEP 4: Vitals -->
        @if (currentStep() === 3) {
          <div class="space-y-5 animate-fade-in" formGroupName="vitals">
            <h3 class="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">4. Diagnostic Health Vitals</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Body Temp (°F)</label>
                <input type="number" step="0.1" formControlName="temperature" placeholder="e.g. 98.6"
                       class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Systolic BP (mmHg)</label>
                <input type="number" formControlName="bloodPressureSys" placeholder="e.g. 120"
                       class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Pulse Rate (bpm)</label>
                <input type="number" formControlName="pulseRate" placeholder="e.g. 72"
                       class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
              </div>
            </div>
            <p class="text-[10px] text-slate-400 leading-relaxed font-semibold uppercase">
              Note: If vitals are omitted, our AI triage engine will assess urgency using symptom texts and pain scales.
            </p>
          </div>
        }

        <!-- STEP 5: Attachments -->
        @if (currentStep() === 4) {
          <div class="space-y-6 animate-fade-in">
            <h3 class="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">5. Supporting Medical Assets</h3>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <!-- File / Report Upload -->
              <div class="p-5 border border-dashed border-slate-350 dark:border-slate-700 rounded-2xl bg-slate-50 dark:bg-slate-900/50 flex flex-col items-center justify-center text-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-primary-500">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
                </svg>
                <div class="text-xs">
                  <span class="font-bold text-primary-500 cursor-pointer hover:underline" (click)="mockUpload('report')">Upload PDFs / Reports</span>
                  <p class="text-[10px] text-slate-400 mt-1">Upload clinical reports or former charts (Mocked)</p>
                </div>
                @if (reportFile()) {
                  <span class="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded border border-emerald-100 dark:border-emerald-900">
                    File: {{ reportFile() }}
                  </span>
                }
              </div>

              <!-- Symptom Image Upload -->
              <div class="p-5 border border-dashed border-slate-350 dark:border-slate-700 rounded-2xl bg-slate-50 dark:bg-slate-900/50 flex flex-col items-center justify-center text-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-accent-500">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
                <div class="text-xs">
                  <span class="font-bold text-accent-500 cursor-pointer hover:underline" (click)="mockUpload('image')">Upload Symptom Photos</span>
                  <p class="text-[10px] text-slate-400 mt-1">Upload photos showing rashes, swelling, etc. (Mocked)</p>
                </div>
                @if (imageFile()) {
                  <span class="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded border border-emerald-100 dark:border-emerald-900">
                    Image: {{ imageFile() }}
                  </span>
                }
              </div>
            </div>

            <!-- Voice Recording Placeholder (WOW Feature) -->
            <div class="p-5 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full flex items-center justify-center bg-rose-500/10 text-rose-500" [class.animate-pulse]="isRecording()">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
                  </svg>
                </div>
                <div>
                  <h4 class="text-xs font-bold text-slate-800 dark:text-white">Record Symptoms Voice Note</h4>
                  <p class="text-[10px] text-slate-500">Record a brief explanation of what you feel (Mocked)</p>
                </div>
              </div>
              <button type="button" (click)="toggleRecording()"
                      [ngClass]="isRecording() ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-800 hover:bg-slate-900'"
                      class="px-4 py-2 text-xs font-bold text-white rounded-xl shadow-sm transition-colors whitespace-nowrap">
                {{ isRecording() ? 'Stop Recording' : 'Start Recording' }}
              </button>
            </div>
          </div>
        }

        <!-- Wizard Navigation & Draft Actions -->
        <div class="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row justify-between gap-4">
          <!-- Draft tools -->
          <div class="flex gap-2">
            <button type="button" (click)="saveDraft()" class="px-4 py-2 border border-slate-350 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
              Save Draft
            </button>
            <button type="button" (click)="loadDraft()" class="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-350 text-xs font-semibold rounded-xl hover:bg-slate-200 transition-colors">
              Load Draft
            </button>
          </div>

          <!-- Progress actions -->
          <div class="flex gap-2">
            @if (currentStep() > 0) {
              <button type="button" (click)="prevStep()" class="px-4 py-2 border border-slate-350 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                Back
              </button>
            }
            
            @if (currentStep() < 4) {
              <button type="button" (click)="nextStep()" class="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold rounded-xl shadow-sm hover:shadow-md transition-all">
                Continue
              </button>
            } @else {
              <button type="submit" [disabled]="intakeForm.invalid || isSubmitting"
                      class="px-8 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-1.5">
                @if (isSubmitting) {
                  <div class="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                }
                Submit Intake
              </button>
            }
          </div>
        </div>

      </form>
    </div>
  `
})
export class IntakeFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private intakeService = inject(IntakeService);
  private toastService = inject(ToastService);
  private authService = inject(AuthService);
  private router = inject(Router);

  currentStep = signal<number>(0);
  isSubmitting = false;
  isRecording = signal<boolean>(false);
  
  steps = ['Personal', 'History', 'Symptoms', 'Vitals', 'Assets'];

  // Mock upload bindings
  reportFile = signal<string>('');
  imageFile = signal<string>('');

  intakeForm: FormGroup = this.fb.group({
    personal: this.fb.group({
      age: [35, [Validators.required, Validators.min(0), Validators.max(120)]],
      gender: ['male', Validators.required],
      phoneNumber: ['', Validators.required]
    }),
    medicalHistory: ['None', Validators.required],
    symptomDetails: this.fb.group({
      symptoms: ['', Validators.required],
      duration: ['', Validators.required],
      painScale: [5, Validators.required]
    }),
    vitals: this.fb.group({
      temperature: [98.6],
      bloodPressureSys: [120],
      bloodPressureDias: [80],
      pulseRate: [72]
    })
  });

  ngOnInit() {
    const user = this.authService.currentUser();
    if (user) {
      this.intakeForm.patchValue({
        personal: {
          phoneNumber: user.phoneNumber || ''
        }
      });
    }
  }

  painColor() {
    const val = this.intakeForm.get('symptomDetails.painScale')?.value;
    if (val >= 8) return 'text-red-500';
    if (val >= 5) return 'text-orange-500';
    return 'text-emerald-500';
  }

  mockUpload(type: 'report' | 'image') {
    if (type === 'report') {
      this.reportFile.set('Lab_Blood_Count_PDF_0716.pdf');
      this.toastService.success('Lab PDF report attached.');
    } else {
      this.imageFile.set('Symptom_Skin_Rash_JPG_0716.jpg');
      this.toastService.success('Symptom JPG photo attached.');
    }
  }

  toggleRecording() {
    this.isRecording.update(rec => {
      if (!rec) {
        this.toastService.info('Recording mock voice notes...');
      } else {
        this.toastService.success('Voice note parsed to symptoms text placeholder.');
      }
      return !rec;
    });
  }

  prevStep() {
    if (this.currentStep() > 0) {
      this.currentStep.update(s => s - 1);
    }
  }

  nextStep() {
    // Validate current step before proceeding
    let valid = true;
    if (this.currentStep() === 0) {
      const personalCtrl = this.intakeForm.get('personal');
      personalCtrl?.markAllAsTouched();
      valid = !!personalCtrl?.valid;
    } else if (this.currentStep() === 1) {
      const historyCtrl = this.intakeForm.get('medicalHistory');
      historyCtrl?.markAllAsTouched();
      valid = !!historyCtrl?.valid;
    } else if (this.currentStep() === 2) {
      const symptomsCtrl = this.intakeForm.get('symptomDetails');
      symptomsCtrl?.markAllAsTouched();
      valid = !!symptomsCtrl?.valid;
    }

    if (valid) {
      this.currentStep.update(s => s + 1);
    } else {
      this.toastService.error('Please complete all required fields on this step.');
    }
  }

  saveDraft() {
    const data = this.intakeForm.value;
    this.intakeService.saveDraft(data);
    this.toastService.success('Form draft saved locally.');
  }

  loadDraft() {
    const draft = this.intakeService.getDraft();
    if (draft) {
      this.intakeForm.patchValue(draft);
      this.toastService.success('Draft restored successfully.');
    } else {
      this.toastService.warning('No saved drafts found.');
    }
  }

  onSubmit() {
    if (this.intakeForm.invalid) {
      this.toastService.error('Form contains validation errors. Please review all steps.');
      return;
    }

    this.isSubmitting = true;
    const formVal = this.intakeForm.value;
    
    // Structure final submission model
    const submission: Partial<any> = {
      patientId: this.authService.currentUser()?.id || 'usr-1',
      patientName: `${this.authService.currentUser()?.firstName} ${this.authService.currentUser()?.lastName}`,
      age: formVal.personal.age,
      gender: formVal.personal.gender,
      phoneNumber: formVal.personal.phoneNumber,
      medicalHistory: formVal.medicalHistory,
      symptoms: formVal.symptomDetails.symptoms,
      duration: formVal.symptomDetails.duration,
      vitals: {
        ...formVal.vitals,
        painScale: formVal.symptomDetails.painScale
      },
      attachments: this.reportFile() ? [this.reportFile()] : [],
      images: this.imageFile() ? [this.imageFile()] : []
    };

    this.intakeService.submitIntake(submission).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        this.intakeService.clearDraft();
        this.toastService.success('Clinical Intake submitted. AI symptom analysis complete!');
        // Navigate to triage result using triageResultId
        this.router.navigate(['/patient/triage-result', res.triageResultId]);
      },
      error: () => {
        this.isSubmitting = false;
        this.toastService.error('Failed to submit intake. Verify connection.');
      }
    });
  }
}
export type IntakeFormComponent = typeof IntakeFormComponent;
