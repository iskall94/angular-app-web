// A page component. Static data for now.
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  stats = [
    { title: 'Users', value: 1280 },
    { title: 'Orders', value: 342 },
    { title: 'Revenue', value: 9800 },
  ];
}
