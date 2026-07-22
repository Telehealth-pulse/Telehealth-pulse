import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="visible" class="flex flex-col items-center justify-center gap-2 p-4 select-none">
      <div [ngClass]="spinnerSize()" class="border-4 border-slate-200 dark:border-slate-800 border-t-primary-600 dark:border-t-primary-500 rounded-full animate-spin"></div>
      <span *ngIf="message" class="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">{{ message }}</span>
    </div>
  `
})
export class SpinnerComponent {
  @Input() visible: boolean = true;
  @Input() message: string = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  spinnerSize() {
    switch (this.size) {
      case 'sm': return 'w-6 h-6';
      case 'lg': return 'w-12 h-12';
      case 'md':
      default: return 'w-8 h-8';
    }
  }
}
