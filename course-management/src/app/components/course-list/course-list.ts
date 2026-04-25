import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseListComponent {
  @Input() courses: Course[] = [];
  @Input() isLoading = false;
  @Output() deleteCourse = new EventEmitter<number>();

  onDelete(id: number): void {
    if (confirm('Are you sure you want to delete this course?')) {
      this.deleteCourse.emit(id);
    }
  }
}
