import { Component } from '@angular/core';
import { CourseDashboardComponent } from './components/course-dashboard/course-dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CourseDashboardComponent],
  template: '<app-course-dashboard></app-course-dashboard>',
  styleUrl: './app.css'
})
export class App {}
