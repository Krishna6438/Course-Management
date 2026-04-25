import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService } from '../../services/course.service';
import { CourseListComponent } from '../course-list/course-list';
import { AddCourseComponent } from '../add-course/add-course';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-course-dashboard',
  standalone: true,
  imports: [CommonModule, CourseListComponent, AddCourseComponent],
  templateUrl: './course-dashboard.html',
  styleUrl: './course-dashboard.css'
})
export class CourseDashboardComponent implements OnInit {
  courses: Course[] = [];
  isLoading = false;
  error = '';

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.isLoading = true;
    this.error = '';
    this.courseService.getCourses().subscribe({
      next: (courses) => {
        this.courses = courses;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading courses:', err);
        this.error = 'Failed to load courses. Make sure the API is running.';
        this.isLoading = false;
      }
    });
  }

  onCourseAdded(newCourse: Omit<Course, 'id'>): void {
    this.isLoading = true;
    this.courseService.addCourse(newCourse).subscribe({
      next: (course) => {
        this.courses = [...this.courses, course];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error adding course:', err);
        this.error = 'Failed to add course. Please try again.';
        this.isLoading = false;
      }
    });
  }

  onDeleteCourse(id: number): void {
    this.isLoading = true;
    this.courseService.deleteCourse(id).subscribe({
      next: () => {
        this.courses = this.courses.filter(c => c.id !== id);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error deleting course:', err);
        this.error = 'Failed to delete course. Please try again.';
        this.isLoading = false;
      }
    });
  }
}
