import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IntakeService } from '../../../core/services/intake.service';
import { MedicalHistoryItem } from '../../../core/models/patient.models';
import { TimelineComponent } from '../../../shared/components/timeline/timeline';

@Component({
  selector: 'app-patient-history',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TimelineComponent],
  template: `
    <div class="space-y-6 animate-fade-in select-none">
      
      <!-- Top banner -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 class="text-2xl font-black text-slate-900 dark:text-white font-display">Medical Timeline History</h2>
          <p class="text-xs text-slate-500">Search and filter your clinical intakes, prescriptions, reports, and clinician appointments.</p>
        </div>
        <a routerLink="/patient/dashboard" class="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
          &larr; Back to Dashboard
        </a>
      </div>

      <!-- Search & Filters Panel -->
      <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <!-- Search box -->
          <div class="sm:col-span-2 relative">
            <input type="text" [(ngModel)]="searchQuery"
                   placeholder="Search symptoms, diagnosis, prescription or physician..."
                   class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-850 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-xs transition-all" />
            <div class="absolute left-3.5 top-3.5 text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4">
                <path stroke-linecap="round" stroke-linejoin="round" d="m21-21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </div>
          </div>

          <!-- Type filter dropdown -->
          <div>
            <select [(ngModel)]="selectedFilter"
                    class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-850 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-xs transition-all">
              <option value="all">All Category Types</option>
              <option value="visit">Visits & Checkups</option>
              <option value="intake">Triage Intakes</option>
              <option value="prescription">Prescriptions</option>
              <option value="report">Laboratory Reports</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Timeline Display -->
      <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md">
        @if (paginatedItems().length > 0) {
          <app-timeline [items]="paginatedItems()"></app-timeline>

          <!-- Pagination Bar -->
          <div class="mt-12 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Showing {{ pageStart() }} to {{ pageEnd() }} of {{ filteredItems().length }} events</span>
            <div class="flex gap-2">
              <button (click)="prevPage()" [disabled]="currentPage() === 1"
                      class="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors">
                Previous
              </button>
              <button (click)="nextPage()" [disabled]="currentPage() === totalPages()"
                      class="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors">
                Next
              </button>
            </div>
          </div>
        } @else {
          <div class="text-center py-12 space-y-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12 text-slate-300 mx-auto">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
            <h4 class="font-bold text-slate-700 dark:text-slate-300 text-sm">No Matching Logs Found</h4>
            <p class="text-xs text-slate-500 max-w-xs mx-auto">Try refining your search query or choosing another category filter.</p>
          </div>
        }
      </div>

    </div>
  `
})
export class PatientHistoryComponent implements OnInit {
  private intakeService = inject(IntakeService);

  historyItems = signal<MedicalHistoryItem[]>([]);
  searchQuery = '';
  selectedFilter = 'all';
  currentPage = signal<number>(1);
  pageSize = 5;

  ngOnInit() {
    this.loadHistory();
  }

  loadHistory() {
    this.intakeService.getHistory().subscribe(items => {
      // Pull history from dynamic db in case of updates
      const dbHistory = localStorage.getItem('db_history');
      if (dbHistory) {
        this.historyItems.set(JSON.parse(dbHistory));
      } else {
        this.historyItems.set(items);
      }
    });
  }

  // Reactive filters using computed signals
  filteredItems = computed(() => {
    const query = this.searchQuery.toLowerCase().trim();
    const type = this.selectedFilter;
    let list = this.historyItems();

    if (type !== 'all') {
      list = list.filter(item => item.type === type);
    }

    if (query) {
      list = list.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.doctorName && item.doctorName.toLowerCase().includes(query)) ||
        (item.notes && item.notes.toLowerCase().includes(query))
      );
    }

    // Reset page to 1 when filters change
    this.currentPage.set(1);
    return list;
  });

  totalPages = computed(() => {
    return Math.ceil(this.filteredItems().length / this.pageSize) || 1;
  });

  paginatedItems = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.filteredItems().slice(start, end);
  });

  pageStart(): number {
    if (this.filteredItems().length === 0) return 0;
    return (this.currentPage() - 1) * this.pageSize + 1;
  }

  pageEnd(): number {
    const potentialEnd = this.currentPage() * this.pageSize;
    return Math.min(potentialEnd, this.filteredItems().length);
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
    }
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
    }
  }
}
export type PatientHistoryComponent = typeof PatientHistoryComponent;
