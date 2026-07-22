import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface HealthTip {
  icon: string;
  title: string;
  description: string;
  category: string;
}

@Component({
  selector: 'app-health-tips',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './health-tips.html',
  styleUrl: './health-tips.scss'
})
export class HealthTipsComponent {

  currentTipIndex = 0;

  tips: HealthTip[] = [
    {
      icon: '',
      title: 'Stay Hydrated',
      description: 'Drink at least 2 litres of water throughout the day.',
      category: 'Hydration'
    },
    {
      icon: '',
      title: 'Eat Balanced Meals',
      description: 'Include vegetables, fruits and protein in your daily meals.',
      category: 'Nutrition'
    },
    {
      icon: '',
      title: 'Stay Active',
      description: 'Aim for at least 30 minutes of physical activity every day.',
      category: 'Fitness'
    },
    {
      icon: '',
      title: 'Sleep Well',
      description: 'Try to get 7–8 hours of quality sleep every night.',
      category: 'Sleep'
    }
  ];

  get currentTip(): HealthTip {
    return this.tips[this.currentTipIndex];
  }

  nextTip(): void {
    this.currentTipIndex =
      (this.currentTipIndex + 1) % this.tips.length;
  }

  previousTip(): void {
    this.currentTipIndex =
      (this.currentTipIndex - 1 + this.tips.length) % this.tips.length;
  }

  selectTip(index: number): void {
    this.currentTipIndex = index;
  }
}