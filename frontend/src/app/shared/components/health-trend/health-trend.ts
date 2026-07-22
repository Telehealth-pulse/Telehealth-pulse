import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface HealthTrend {
  month: string;
  score: number;
}

@Component({
  selector: 'app-health-trend',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './health-trend.html',
  styleUrl: './health-trend.scss'
})
export class HealthTrendComponent {

  healthData: HealthTrend[] = [
    { month: 'Jan', score: 62 },
    { month: 'Feb', score: 68 },
    { month: 'Mar', score: 65 },
    { month: 'Apr', score: 74 },
    { month: 'May', score: 80 },
    { month: 'Jun', score: 87 }
  ];

  currentScore = 87;
  improvement = 25;

  getPoints(): string {
    const width = 600;
    const height = 220;
    const paddingX = 30;
    const paddingY = 25;

    const usableWidth = width - paddingX * 2;
    const usableHeight = height - paddingY * 2;

    return this.healthData
      .map((item, index) => {

        const x =
          paddingX +
          (index * usableWidth) /
          (this.healthData.length - 1);

        const y =
          height -
          paddingY -
          (item.score / 100) * usableHeight;

        return `${x},${y}`;

      })
      .join(' ');
  }

  getX(index: number): number {

    const width = 600;
    const padding = 30;

    return (
      padding +
      (index * (width - padding * 2)) /
      (this.healthData.length - 1)
    );

  }

  getY(score: number): number {

    const height = 220;
    const padding = 25;

    return (
      height -
      padding -
      (score / 100) * (height - padding * 2)
    );

  }
}