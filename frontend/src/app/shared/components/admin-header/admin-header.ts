import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-header',
  standalone: true,
  imports: [],
  templateUrl: './admin-header.html',
  styleUrl: './admin-header.scss'
})
export class AdminHeaderComponent {

  adminName = 'System Administrator';

  lastLogin = 'Today, 09:15 AM';

}