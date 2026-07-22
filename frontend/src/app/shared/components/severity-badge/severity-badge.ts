import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-severity-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [ngClass]="badgeClass()" class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider select-none border">
      {{ severity }}
    </span>
  `
})
export class SeverityBadgeComponent {
  @Input() severity: 'low' | 'medium' | 'high' | 'critical' | string = 'low';

  badgeClass() {
    switch (this.severity?.toLowerCase()) {
      case 'critical':
        return 'bg-red-500/10 text-red-500 border-red-500/25 animate-pulse';
      case 'high':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/25';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/25';
      case 'low':
      default:
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/25';
    }
  }
}
