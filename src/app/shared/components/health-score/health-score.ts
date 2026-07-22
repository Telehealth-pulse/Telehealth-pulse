import { Component } from '@angular/core';

@Component({
  selector: 'app-health-score',
  standalone: true,
  imports: [],
  templateUrl: './health-score.html',
  styleUrl: './health-score.scss'
})
export class HealthScoreComponent {

  score = 87;

  status = 'Excellent';

  risk = 'Low Risk';

  updated = '2 mins ago';

}