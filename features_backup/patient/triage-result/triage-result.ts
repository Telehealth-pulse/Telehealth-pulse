import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TriageService } from '../../../core/services/triage.service';
import { TriageResult } from '../../../core/models/triage.models';
import { SeverityBadgeComponent } from '../../../shared/components/severity-badge/severity-badge';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner';

@Component({
  selector: 'app-triage-result',
  standalone: true,
  imports: [CommonModule, RouterLink, SeverityBadgeComponent, SpinnerComponent],
  template: `
    <div class="max-w-4xl mx-auto space-y-6 select-none animate-fade-in">
      
      <!-- Top banner -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 class="text-2xl font-black text-slate-900 dark:text-white font-display">AI Triage Outcome Report</h2>
          <p class="text-xs text-slate-500">Clinical symptom matching, vital signs analysis and triage categorization.</p>
        </div>
        <a routerLink="/patient/dashboard" class="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
          &larr; Back to Dashboard
        </a>
      </div>

      @if (isLoading()) {
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-12 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-center">
          <app-spinner message="Running AI triage engine and matching historical archives..."></app-spinner>
        </div>
      } @else if (result()) {
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <!-- LEFT COLUMN: GAUGE & ACTIONS -->
          <div class="space-y-6 lg:col-span-1">
            
            <!-- Urgency Score Card -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-md text-center space-y-4">
              <span class="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Urgency Rating</span>
              
              <!-- Circular Score -->
              <div class="relative w-36 h-36 mx-auto">
                <svg viewBox="0 0 100 100" class="w-full h-full -rotate-90">
                  <!-- Background circle -->
                  <circle cx="50" cy="50" r="42" fill="transparent" stroke="#f1f5f9" stroke-width="8" class="dark:stroke-slate-850" />
                  <!-- Fore circle -->
                  <circle cx="50" cy="50" r="42" fill="transparent"
                          [attr.stroke]="scoreColor(result()?.severity)"
                          stroke-width="8"
                          [attr.stroke-dasharray]="circleCircumference"
                          [attr.stroke-dashoffset]="circleOffset(result()?.urgencyScore)"
                          stroke-linecap="round"
                          class="transition-all duration-1000" />
                </svg>
                <div class="absolute inset-0 flex flex-col items-center justify-center">
                  <span class="text-3xl font-black text-slate-800 dark:text-white leading-none">
                    {{ result()?.urgencyScore }}%
                  </span>
                  <span class="text-[9px] uppercase font-bold text-slate-400 mt-1">Urgent Index</span>
                </div>
              </div>

              <!-- Severity Description -->
              <div class="space-y-1.5 pt-2">
                <app-severity-badge [severity]="result()?.severity || 'low'"></app-severity-badge>
                <h4 class="font-extrabold text-slate-800 dark:text-white text-sm">
                  {{ result()?.emergencyTier }}
                </h4>
              </div>

              <div class="border-t border-slate-100 dark:border-slate-800 pt-3 flex justify-between items-center text-xs">
                <span class="text-slate-400 font-semibold">AI Confidence:</span>
                <span class="font-extrabold text-primary-500">{{ result()?.confidenceScore }}%</span>
              </div>
            </div>

            <!-- Action Prompt -->
            <div class="p-6 rounded-3xl bg-slate-900 text-white space-y-4 shadow-lg">
              <span class="text-[10px] uppercase font-bold tracking-widest text-primary-400">RECOMMENDED DIRECTION</span>
              <h3 class="font-bold text-sm leading-snug">
                {{ result()?.suggestedAction }}
              </h3>
              <p class="text-[11px] text-slate-400 leading-relaxed">
                This diagnostic matches clinical symptoms against historic profiles. Always seek immediate paramedic intervention in emergency environments.
              </p>
            </div>
          </div>

          <!-- RIGHT COLUMN: RISKS, HISTORIC CASES, TIMELINE -->
          <div class="lg:col-span-2 space-y-6">
            
            <!-- Risk Indicators -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 class="font-bold text-slate-850 dark:text-slate-100 text-base flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5 text-red-500">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
                Identified Risk Indicators
              </h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                @for (risk of result()?.riskIndicators; track risk) {
                  <div class="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                    <span class="text-red-500 font-bold text-sm leading-none">•</span>
                    <span class="text-xs text-slate-700 dark:text-slate-350 font-semibold">{{ risk }}</span>
                  </div>
                }
              </div>
            </div>

            <!-- Historical Case Matches -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 class="font-bold text-slate-850 dark:text-slate-100 text-base flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5 text-primary-500">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.375M9 18h3.375m-3-12h3.375M9 9h1.5m4-5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z" />
                </svg>
                Similar Historical Cases (Matched Archives)
              </h3>
              <div class="space-y-3">
                @for (c of result()?.matchingCases; track c.caseId) {
                  <div class="p-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-sm space-y-2">
                    <div class="flex justify-between items-center text-xs">
                      <span class="font-bold text-slate-400">ID: {{ c.caseId }}</span>
                      <span class="px-2 py-0.5 bg-emerald-100/60 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 font-extrabold rounded">
                        {{ c.similarity }}% Match
                      </span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div>
                        <span class="font-bold text-slate-400">Symptoms:</span>
                        <p class="text-slate-700 dark:text-slate-300 italic truncate">{{ c.symptoms }}</p>
                      </div>
                      <div>
                        <span class="font-bold text-slate-400">Diagnosis:</span>
                        <p class="text-slate-700 dark:text-slate-300 font-semibold">{{ c.diagnosis }}</p>
                      </div>
                      <div>
                        <span class="font-bold text-slate-400">Treatment:</span>
                        <p class="text-slate-700 dark:text-slate-300">{{ c.treatment }}</p>
                      </div>
                    </div>
                  </div>
                }
              </div>
            </div>

            <!-- Recommended Next Steps Checklist -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 class="font-bold text-slate-850 dark:text-slate-100 text-base">Next Action Steps</h3>
              <div class="space-y-3">
                @for (step of result()?.recommendedNextSteps; track step; let idx = $index) {
                  <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-900/60 cursor-pointer select-none transition-colors">
                    <input type="checkbox"
                           (change)="toggleStep(idx)"
                           [checked]="completedSteps[idx]"
                           class="w-4 h-4 mt-0.5 accent-primary-600 rounded border-slate-300 cursor-pointer" />
                    <span [class.line-through]="completedSteps[idx]" [class.text-slate-400]="completedSteps[idx]"
                          class="text-xs font-semibold text-slate-750 dark:text-slate-200">
                      {{ step }}
                    </span>
                  </label>
                }
              </div>
            </div>

          </div>
        </div>
      }
    </div>
  `
})
export class TriageResultComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private triageService = inject(TriageService);

  result = signal<TriageResult | null>(null);
  isLoading = signal<boolean>(true);

  // SVG Gauge calculations
  circleCircumference = 2 * Math.PI * 42; // ~263.89
  completedSteps: boolean[] = [];

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.loadTriage(id);
      }
    });
  }

  loadTriage(id: string) {
    this.isLoading.set(true);
    this.triageService.getTriageResult(id).subscribe({
      next: (res) => {
        this.result.set(res);
        this.completedSteps = Array(res.recommendedNextSteps.length).fill(false);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  scoreColor(severity: string | undefined): string {
    switch (severity?.toLowerCase()) {
      case 'critical': return '#ef4444'; // Red
      case 'high': return '#f97316'; // Orange
      case 'medium': return '#eab308'; // Yellow
      case 'low':
      default: return '#10b981'; // Green
    }
  }

  circleOffset(score: number | undefined): number {
    const scoreVal = score || 0;
    const percentage = scoreVal / 100;
    return this.circleCircumference * (1 - percentage);
  }

  toggleStep(idx: number) {
    this.completedSteps[idx] = !this.completedSteps[idx];
  }
}
export type TriageResultComponent = typeof TriageResultComponent;
