import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface HealthStat {

  type:
    | 'heart'
    | 'pressure'
    | 'temperature'
    | 'oxygen';

  title: string;

  value: string;

  unit?: string;

  trend: string;

  trendType:
    | 'good'
    | 'neutral';

}

@Component({

  selector: 'app-stats-cards',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl:
    './stats-cards.html',

  styleUrl:
    './stats-cards.scss'

})

export class StatsCardsComponent {

  stats: HealthStat[] = [

    {

      type: 'heart',

      title: 'Heart Rate',

      value: '72',

      unit: 'bpm',

      trend: 'Normal',

      trendType: 'good'

    },

    {

      type: 'pressure',

      title: 'Blood Pressure',

      value: '120/80',

      unit: 'mmHg',

      trend: 'Normal',

      trendType: 'good'

    },

    {

      type: 'temperature',

      title: 'Temperature',

      value: '98.6',

      unit: '°F',

      trend: 'Normal',

      trendType: 'good'

    },

    {

      type: 'oxygen',

      title: 'SpO₂',

      value: '98',

      unit: '%',

      trend: 'Normal',

      trendType: 'good'

    }

  ];

}
