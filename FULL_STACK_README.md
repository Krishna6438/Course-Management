# 🎓 Course Management Application

A full-stack web application for managing courses built with **Angular 17** (frontend) and **.NET Core 9.0** (backend).

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running the Application](#-running-the-application)
- [API Endpoints](#-api-endpoints)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)

---

## ✨ Features

### ✅ Core Features
- ✅ Display courses in a professional table layout
- ✅ Add new courses with validation
- ✅ Delete existing courses with confirmation
- ✅ Real-time UI updates using RxJS Observables
- ✅ Responsive design with Tailwind CSS
- ✅ Loading states and error handling
- ✅ Form validation (Title, Instructor, Duration)

### 🎨 UI/UX
- Professional dashboard layout
- Two-column responsive grid (Catalog on left, Form on right)
- Color-coded sections (Blue for catalog, Green for form)
- Smooth animations and hover effects
- Loading spinners and success messages
- Error notifications with dismiss button

### 🔧 Technical Features
- Standalone Angular 17 components (no NgModules)
- RxJS BehaviorSubject for state management
- HttpClient with async observables
- Reactive Forms with real-time validation
- CORS-enabled .NET API
- In-memory data storage
- OpenAPI/Swagger documentation

---

## 🏗️ Architecture

### Frontend (Angular 17)
```
src/app/
├── components/
│   ├── course-dashboard/        # Main container component
│   ├── course-list/              # Table view component
│   └── add-course/               # Form component
├── services/
│   └── course.service.ts         # API communication & state management
└── models/
    └── course.model.ts           # TypeScript interfaces
```

### Backend (.NET Core 9.0)
```
CourseManagementAPI/
├── Controllers/
│   └── CoursesController.cs      # REST API endpoints
├── Models/
│   └── Course.cs                 # Data model
└── Program.cs                    # Configuration & middleware
```

---

## 📦 Prerequisites

### Frontend
- **Node.js**: v18.x or higher
- **Angular CLI**: v17.x
- **npm**: v9.x or higher

### Backend
- **.NET SDK**: v9.0 or higher
- **Visual Studio Code** or **Visual Studio**

### Verify Installation
```bash
# Check Node.js and npm
node --version
npm --version

# Check .NET
dotnet --version
```

---

## 🚀 Installation

### Step 1: Clone/Navigate to Project Directory
```bash
cd /Users/krishnasharma/Desktop/Day04
```

### Step 2: Frontend Setup (Angular)
```bash
cd course-management
npm install
```

### Step 3: Backend Setup (.NET)
```bash
cd ../CourseManagementAPI/CourseManagementAPI
dotnet restore
dotnet build
```

---

## 🎬 Running the Application

### Terminal 1: Start .NET API (Port 5000)
```bash
cd /Users/krishnasharma/Desktop/Day04/CourseManagementAPI/CourseManagementAPI
dotnet run
```

**Expected Output:**
```
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: http://localhost:5000
      Now listening on: https://localhost:7000
```

### Terminal 2: Start Angular Dev Server (Port 4200)
```bash
cd /Users/krishnasharma/Desktop/Day04/course-management
ng serve --open
```

Or without auto-opening:
```bash
ng serve
# Then visit: http://localhost:4200
```

### Verify Everything Works
1. **API Health Check**: http://localhost:5000/api/health
2. **Swagger UI**: http://localhost:5000/swagger/index.html
3. **Angular App**: http://localhost:4200

---

## 📡 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Get All Courses
```http
GET /api/courses
```
**Response:**
```json
[
  {
    "id": 1,
    "title": "Angular Fundamentals",
    "instructor": "John Doe",
    "duration": 40
  }
]
```

#### 2. Get Single Course
```http
GET /api/courses/{id}
```

#### 3. Create Course
```http
POST /api/courses
Content-Type: application/json

{
  "title": "Web Development",
  "instructor": "Jane Smith",
  "duration": 50
}
```

**Response (201 Created):**
```json
{
  "id": 5,
  "title": "Web Development",
  "instructor": "Jane Smith",
  "duration": 50
}
```

#### 4. Update Course
```http
PUT /api/courses/{id}
Content-Type: application/json

{
  "title": "Updated Title",
  "instructor": "New Instructor",
  "duration": 60
}
```

#### 5. Delete Course
```http
DELETE /api/courses/{id}
```
**Response:** 204 No Content

#### 6. Health Check
```http
GET /api/health
```
**Response:**
```json
{
  "status": "API is running",
  "timestamp": "2024-04-25T17:30:00.000Z"
}
```

---

## 📁 Project Structure

### Angular Frontend
```
course-management/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── course-dashboard/
│   │   │   │   ├── course-dashboard.ts
│   │   │   │   ├── course-dashboard.html
│   │   │   │   └── course-dashboard.css
│   │   │   ├── course-list/
│   │   │   │   ├── course-list.ts
│   │   │   │   ├── course-list.html
│   │   │   │   └── course-list.css
│   │   │   └── add-course/
│   │   │       ├── add-course.ts
│   │   │       ├── add-course.html
│   │   │       └── add-course.css
│   │   ├── services/
│   │   │   └── course.service.ts
│   │   ├── models/
│   │   │   └── course.model.ts
│   │   ├── app.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── main.ts
│   ├── index.html
│   └── styles.css
├── angular.json
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

### .NET Backend
```
CourseManagementAPI/
├── Controllers/
│   └── CoursesController.cs
├── Models/
│   └── Course.cs
├── Properties/
│   └── launchSettings.json
├── Program.cs
├── CourseManagementAPI.csproj
└── bin/Debug/net9.0/
```

---

## 🛠️ Technologies Used

### Frontend
- **Angular 17** - Framework (standalone components)
- **TypeScript** - Language
- **RxJS** - Reactive programming
- **Tailwind CSS** - Styling
- **Reactive Forms** - Form management
- **HttpClient** - API communication

### Backend
- **.NET Core 9.0** - Framework
- **C#** - Language
- **ASP.NET Core** - Web API
- **CORS** - Cross-origin support
- **Swagger/OpenAPI** - API documentation
- **In-Memory Storage** - Data persistence (development)

---

## 📝 Course Model

```typescript
interface Course {
  id: number;              // Unique identifier
  title: string;           // Course name (min 3 chars)
  instructor: string;      // Instructor name (min 2 chars)
  duration: number;        // Hours (1-200)
}
```

---

## 🧪 Sample Data

The API comes with 4 pre-loaded courses:

| ID | Title | Instructor | Duration |
|---|---|---|---|
| 1 | Angular Fundamentals | John Doe | 40 |
| 2 | C# Advanced | Jane Smith | 50 |
| 3 | Web Development Basics | Mike Johnson | 35 |
| 4 | Database Design | Sarah Williams | 45 |

---

## ⚙️ Configuration

### CORS Configuration
The API allows requests from `http://localhost:4200` (Angular dev server).

**To allow other origins**, edit `Program.cs`:
```csharp
.WithOrigins("http://localhost:4200", "http://your-domain.com")
```

### API URL
The Angular service uses: `http://localhost:5000/api/courses`

**To change**, edit `course.service.ts`:
```typescript
private apiUrl = 'http://your-api-url/api/courses';
```

---

## 🐛 Troubleshooting

### Issue: Angular app shows "Failed to load courses"
- ✅ Ensure .NET API is running on `http://localhost:5000`
- ✅ Check CORS is enabled in `Program.cs`
- ✅ Verify firewall allows port 5000

### Issue: API shows port already in use
```bash
# Kill process on port 5000 (macOS/Linux)
lsof -ti:5000 | xargs kill -9

# Or use different port in launchSettings.json
```

### Issue: npm install fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: .NET build fails
```bash
# Clean and rebuild
dotnet clean
dotnet restore
dotnet build
```

---

## 📚 Learning Resources

- [Angular 17 Docs](https://angular.io/docs)
- [RxJS Documentation](https://rxjs.dev/)
- [ASP.NET Core Docs](https://docs.microsoft.com/en-us/aspnet/core/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [RESTful API Design](https://restfulapi.net/)

---

## 💡 Future Enhancements

- [ ] Database integration (SQL Server/PostgreSQL)
- [ ] Authentication & Authorization
- [ ] Course enrollment tracking
- [ ] Student management
- [ ] Advanced filtering & search
- [ ] Course ratings & reviews
- [ ] File upload for course materials
- [ ] Email notifications
- [ ] Pagination for large datasets
- [ ] Unit tests & E2E tests

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Author

Built with ❤️ for learning purposes.

---

## 🚀 Quick Start Commands

```bash
# Terminal 1: Start API
cd /Users/krishnasharma/Desktop/Day04/CourseManagementAPI/CourseManagementAPI
dotnet run

# Terminal 2: Start Angular App
cd /Users/krishnasharma/Desktop/Day04/course-management
ng serve --open
```

Then visit: **http://localhost:4200** ✨

