import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-add-course',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-course.html',
  styleUrl: './add-course.css'
})
export class AddCourseComponent {
  @Output() courseAdded = new EventEmitter<Omit<Course, 'id'>>();
  
  courseForm: FormGroup;
  isSubmitting = false;
  successMessage = '';

  constructor(private fb: FormBuilder) {
    this.courseForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      instructor: ['', [Validators.required, Validators.minLength(2)]],
      duration: ['', [Validators.required, Validators.min(1), Validators.max(200)]]
    });
  }

  onSubmit(): void {
    if (this.courseForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const newCourse = this.courseForm.value;
    
    this.courseAdded.emit(newCourse);
    
    // Reset form after submission
    setTimeout(() => {
      this.courseForm.reset();
      this.isSubmitting = false;
      this.successMessage = 'Course added successfully!';
      setTimeout(() => {
        this.successMessage = '';
      }, 3000);
    }, 500);
  }

  get titleError(): string {
    const control = this.courseForm.get('title');
    if (control?.hasError('required')) return 'Title is required';
    if (control?.hasError('minlength')) return 'Title must be at least 3 characters';
    return '';
  }

  get instructorError(): string {
    const control = this.courseForm.get('instructor');
    if (control?.hasError('required')) return 'Instructor is required';
    if (control?.hasError('minlength')) return 'Instructor must be at least 2 characters';
    return '';
  }

  get durationError(): string {
    const control = this.courseForm.get('duration');
    if (control?.hasError('required')) return 'Duration is required';
    if (control?.hasError('min')) return 'Duration must be at least 1 hour';
    if (control?.hasError('max')) return 'Duration cannot exceed 200 hours';
    return '';
  }
}
