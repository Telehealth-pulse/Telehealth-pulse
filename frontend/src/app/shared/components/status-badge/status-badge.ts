import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [ngClass]="badgeClass()" class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider select-none border">
      {{ status }}
    </span>
  `
})
export class StatusBadgeComponent {
  @Input() status: string = 'pending';

  badgeClass() {
    switch (this.status?.toLowerCase()) {
      case 'approved':
      case 'reviewed':
        return 'bg-emerald-50 dark:bg-emerald-950/25 text-emerald-600 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-900/30';
      case 'rejected':
        return 'bg-rose-50 dark:bg-rose-950/25 text-rose-600 dark:text-rose-400 border-rose-200/50 dark:border-rose-900/30';
      case 'draft':
        return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700/50';
      case 'critical':
        return 'bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-900/50 animate-pulse';
      case 'scheduled':
        return 'bg-blue-50 dark:bg-blue-950/25 text-blue-600 dark:text-blue-400 border-blue-200/50 dark:border-blue-900/30';
      default:
        return 'bg-amber-50 dark:bg-amber-950/25 text-amber-600 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/30';
    }
  }
}
