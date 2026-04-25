# 🎓 Course Management Application - Complete Code Summary

## 📦 COMPLETE PROJECT FILES

This document contains all the code files for the full-stack Course Management Application.

---

## 🔵 FRONTEND (Angular 17) - Complete Code

### 1. Course Model (`src/app/models/course.model.ts`)
```typescript
export interface Course {
  id: number;
  title: string;
  instructor: string;
  duration: number; // in hours
}
```

### 2. Course Service (`src/app/services/course.service.ts`)
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private apiUrl = 'http://localhost:5000/api/courses';
  private coursesSubject = new BehaviorSubject<Course[]>([]);
  public courses$ = this.coursesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl).pipe(
      tap(courses => this.coursesSubject.next(courses))
    );
  }

  addCourse(course: Omit<Course, 'id'>): Observable<Course> {
    return this.http.post<Course>(this.apiUrl, course).pipe(
      tap(newCourse => {
        const currentCourses = this.coursesSubject.value;
        this.coursesSubject.next([...currentCourses, newCourse]);
      })
    );
  }

  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        const currentCourses = this.coursesSubject.value;
        const filteredCourses = currentCourses.filter(course => course.id !== id);
        this.coursesSubject.next(filteredCourses);
      })
    );
  }

  getCoursesSnapshot(): Course[] {
    return this.coursesSubject.value;
  }
}
```

### 3. Course List Component (`src/app/components/course-list/course-list.ts`)
```typescript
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
```

### 4. Course List Template (`src/app/components/course-list/course-list.html`)
```html
<div class="bg-white rounded-lg shadow-md overflow-hidden">
  <div class="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-4">
    <h2 class="text-white text-xl font-bold">📚 Course Catalog</h2>
  </div>

  <div class="p-6">
    @if (isLoading) {
      <div class="flex justify-center items-center py-8">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span class="ml-2 text-gray-600">Loading courses...</span>
      </div>
    } @else if (courses.length === 0) {
      <div class="text-center py-8">
        <p class="text-gray-500 text-lg">No courses available. Add one to get started!</p>
      </div>
    } @else {
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b-2 border-gray-200">
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Title</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Instructor</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Duration (hrs)</th>
              <th class="px-6 py-3 text-center text-sm font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            @for (course of courses; track course.id) {
              <tr class="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 text-sm text-gray-700 font-medium">#{{ course.id }}</td>
                <td class="px-6 py-4 text-sm text-gray-700">{{ course.title }}</td>
                <td class="px-6 py-4 text-sm text-gray-600">{{ course.instructor }}</td>
                <td class="px-6 py-4 text-sm text-gray-700 font-medium">{{ course.duration }}</td>
                <td class="px-6 py-4 text-center">
                  <button
                    (click)="onDelete(course.id)"
                    class="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  </div>
</div>
```

### 5. Add Course Component (`src/app/components/add-course/add-course.ts`)
```typescript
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
```

### 6. Add Course Template (`src/app/components/add-course/add-course.html`)
```html
<div class="bg-white rounded-lg shadow-md overflow-hidden">
  <div class="bg-gradient-to-r from-green-600 to-green-800 px-6 py-4">
    <h2 class="text-white text-xl font-bold">➕ Add New Course</h2>
  </div>

  <div class="p-6">
    @if (successMessage) {
      <div class="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
        ✅ {{ successMessage }}
      </div>
    }

    <form [formGroup]="courseForm" (ngSubmit)="onSubmit()" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Course Title <span class="text-red-500">*</span>
        </label>
        <input
          type="text"
          formControlName="title"
          placeholder="Enter course title"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
        @if (courseForm.get('title')?.touched && titleError) {
          <p class="mt-1 text-sm text-red-600">{{ titleError }}</p>
        }
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Instructor Name <span class="text-red-500">*</span>
        </label>
        <input
          type="text"
          formControlName="instructor"
          placeholder="Enter instructor name"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
        @if (courseForm.get('instructor')?.touched && instructorError) {
          <p class="mt-1 text-sm text-red-600">{{ instructorError }}</p>
        }
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Duration (Hours) <span class="text-red-500">*</span>
        </label>
        <input
          type="number"
          formControlName="duration"
          placeholder="Enter duration in hours"
          min="1"
          max="200"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
        @if (courseForm.get('duration')?.touched && durationError) {
          <p class="mt-1 text-sm text-red-600">{{ durationError }}</p>
        }
      </div>

      <button
        type="submit"
        [disabled]="courseForm.invalid || isSubmitting"
        class="w-full mt-6 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        @if (isSubmitting) {
          <span>🔄 Adding Course...</span>
        } @else {
          <span>✅ Add Course</span>
        }
      </button>
    </form>
  </div>
</div>
```

### 7. Course Dashboard Component (`src/app/components/course-dashboard/course-dashboard.ts`)
```typescript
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
```

### 8. Course Dashboard Template (`src/app/components/course-dashboard/course-dashboard.html`)
```html
<div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
  <div class="max-w-7xl mx-auto">
    <div class="mb-8 text-center">
      <h1 class="text-4xl font-bold text-gray-800 mb-2">🎓 Course Management Dashboard</h1>
      <p class="text-gray-600 text-lg">Manage your courses efficiently</p>
    </div>

    @if (error) {
      <div class="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center">
        <span class="mr-2">⚠️</span>
        <span>{{ error }}</span>
        <button
          (click)="error = ''"
          class="ml-auto text-red-700 hover:text-red-900 font-bold"
        >
          ✕
        </button>
      </div>
    }

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <app-course-list
          [courses]="courses"
          [isLoading]="isLoading"
          (deleteCourse)="onDeleteCourse($event)"
        ></app-course-list>
      </div>

      <div>
        <app-add-course
          (courseAdded)="onCourseAdded($event)"
        ></app-add-course>
      </div>
    </div>

    <div class="mt-8 text-center text-gray-600 text-sm">
      <p>© 2024 Course Management System. Built with Angular 17 & .NET Core</p>
    </div>
  </div>
</div>
```

### 9. App Configuration (`src/app/app.config.ts`)
```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient()
  ]
};
```

### 10. Root App Component (`src/app/app.ts`)
```typescript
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
```

---

## 🔴 BACKEND (.NET Core) - Complete Code

### 1. Course Model (`Models/Course.cs`)
```csharp
namespace CourseManagementAPI.Models;

public class Course
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Instructor { get; set; } = string.Empty;
    public int Duration { get; set; } // in hours
}
```

### 2. Courses Controller (`Controllers/CoursesController.cs`)
```csharp
using CourseManagementAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace CourseManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CoursesController : ControllerBase
{
    private static List<Course> courses = new()
    {
        new Course { Id = 1, Title = "Angular Fundamentals", Instructor = "John Doe", Duration = 40 },
        new Course { Id = 2, Title = "C# Advanced", Instructor = "Jane Smith", Duration = 50 },
        new Course { Id = 3, Title = "Web Development Basics", Instructor = "Mike Johnson", Duration = 35 },
        new Course { Id = 4, Title = "Database Design", Instructor = "Sarah Williams", Duration = 45 }
    };
    
    private static int nextId = 5;

    /// <summary>Get all courses</summary>
    [HttpGet]
    public ActionResult<IEnumerable<Course>> GetCourses()
    {
        return Ok(courses);
    }

    /// <summary>Get a specific course by ID</summary>
    [HttpGet("{id}")]
    public ActionResult<Course> GetCourse(int id)
    {
        var course = courses.FirstOrDefault(c => c.Id == id);
        if (course == null)
        {
            return NotFound(new { message = $"Course with ID {id} not found" });
        }
        return Ok(course);
    }

    /// <summary>Create a new course</summary>
    [HttpPost]
    public ActionResult<Course> CreateCourse([FromBody] CreateCourseDto courseDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        var course = new Course
        {
            Id = nextId++,
            Title = courseDto.Title,
            Instructor = courseDto.Instructor,
            Duration = courseDto.Duration
        };

        courses.Add(course);
        return CreatedAtAction(nameof(GetCourse), new { id = course.Id }, course);
    }

    /// <summary>Update an existing course</summary>
    [HttpPut("{id}")]
    public ActionResult<Course> UpdateCourse(int id, [FromBody] UpdateCourseDto courseDto)
    {
        var course = courses.FirstOrDefault(c => c.Id == id);
        if (course == null)
        {
            return NotFound(new { message = $"Course with ID {id} not found" });
        }

        if (!string.IsNullOrEmpty(courseDto.Title))
            course.Title = courseDto.Title;
        if (!string.IsNullOrEmpty(courseDto.Instructor))
            course.Instructor = courseDto.Instructor;
        if (courseDto.Duration > 0)
            course.Duration = courseDto.Duration;

        return Ok(course);
    }

    /// <summary>Delete a course</summary>
    [HttpDelete("{id}")]
    public ActionResult DeleteCourse(int id)
    {
        var course = courses.FirstOrDefault(c => c.Id == id);
        if (course == null)
        {
            return NotFound(new { message = $"Course with ID {id} not found" });
        }

        courses.Remove(course);
        return NoContent();
    }
}

/// <summary>DTO for creating a new course</summary>
public class CreateCourseDto
{
    public string Title { get; set; } = string.Empty;
    public string Instructor { get; set; } = string.Empty;
    public int Duration { get; set; }
}

/// <summary>DTO for updating a course</summary>
public class UpdateCourseDto
{
    public string? Title { get; set; }
    public string? Instructor { get; set; }
    public int Duration { get; set; }
}
```

### 3. Program Configuration (`Program.cs`)
```csharp
var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddSwaggerGen();

// Add CORS policy
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200") // Angular dev server
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Enable CORS
app.UseCors("AllowAngularApp");

app.UseHttpsRedirection();
app.UseAuthorization();

// Map controllers
app.MapControllers();

// Health check endpoint
app.MapGet("/api/health", () => Results.Ok(new { status = "API is running", timestamp = DateTime.UtcNow }))
   .WithName("HealthCheck")
   .WithOpenApi();

app.Run();
```

### 4. Launch Settings (`Properties/launchSettings.json`)
```json
{
  "$schema": "https://json.schemastore.org/launchsettings.json",
  "profiles": {
    "http": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": false,
      "applicationUrl": "http://localhost:5000",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    },
    "https": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": false,
      "applicationUrl": "https://localhost:7000;http://localhost:5000",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    }
  }
}
```

### 5. Project File (`CourseManagementAPI.csproj`)
```xml
<Project Sdk="Microsoft.NET.Sdk.Web">

  <PropertyGroup>
    <TargetFramework>net9.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="Microsoft.AspNetCore.OpenApi" Version="9.0.13" />
    <PackageReference Include="Swashbuckle.AspNetCore" Version="6.4.0" />
  </ItemGroup>

</Project>
```

---

## 🚀 Quick Start

### Start API (Terminal 1)
```bash
cd /Users/krishnasharma/Desktop/Day04/CourseManagementAPI/CourseManagementAPI
dotnet run
```

### Start Angular App (Terminal 2)
```bash
cd /Users/krishnasharma/Desktop/Day04/course-management
ng serve --open
```

Visit: **http://localhost:4200** ✨

---

