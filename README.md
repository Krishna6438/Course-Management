# 🎓 Course Management Application - Full Stack

A complete full-stack course management system built with **Angular 17** (frontend) and **.NET Core 9.0** (backend).

## 📦 Project Structure

```
Course-Management/
├── course-management/               # Angular 17 Frontend (Standalone Components)
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── course-dashboard/
│   │   │   │   ├── course-list/
│   │   │   │   └── add-course/
│   │   │   ├── services/
│   │   │   │   └── course.service.ts
│   │   │   └── models/
│   │   │       └── course.model.ts
│   │   └── main.ts
│   ├── package.json
│   └── angular.json
│
├── CourseManagementAPI/             # .NET Core 9.0 Web API
│   └── CourseManagementAPI/
│       ├── Controllers/
│       │   └── CoursesController.cs
│       ├── Models/
│       │   └── Course.cs
│       ├── Program.cs
│       └── CourseManagementAPI.csproj
│
├── DOCUMENTATION_INDEX.md           # Documentation guide
├── QUICK_START_GUIDE.md             # Quick reference
├── FULL_STACK_README.md             # Complete documentation
├── API_TESTING_GUIDE.md             # API reference
├── CODE_SUMMARY.md                  # Source code
└── README.md                        # This file
```

## ✨ Features

### Frontend (Angular 17)
- ✅ Standalone components (no NgModules)
- ✅ Course Catalog table view
- ✅ Add Course reactive form with validation
- ✅ Delete courses with confirmation
- ✅ Real-time UI updates with RxJS
- ✅ Responsive design with Tailwind CSS
- ✅ Loading states and error handling
- ✅ Professional UI/UX

### Backend (.NET Core)
- ✅ RESTful API with 6 endpoints
- ✅ CRUD operations (Create, Read, Update, Delete)
- ✅ CORS enabled
- ✅ In-memory data storage
- ✅ Swagger/OpenAPI documentation
- ✅ Input validation
- ✅ Error handling
- ✅ Health check endpoint

## 🚀 Quick Start

### Prerequisites
- **Node.js**: v18.x or higher
- **.NET SDK**: v9.0 or higher
- **npm**: v9.x or higher

### Frontend Setup
```bash
cd course-management
npm install
npm run build
# Or for development: npm start
```

### Backend Setup
```bash
cd CourseManagementAPI/CourseManagementAPI
dotnet restore
dotnet build
dotnet run
```

### Access the Application
- **Frontend**: http://localhost:4200
- **API**: http://localhost:5000
- **Swagger Docs**: http://localhost:5000/swagger
- **Health Check**: http://localhost:5000/api/health

## 📚 Documentation

- **[QUICK_START_GUIDE.md](QUICK_START_GUIDE.md)** - How to run and test the application
- **[FULL_STACK_README.md](FULL_STACK_README.md)** - Complete setup and deployment guide
- **[API_TESTING_GUIDE.md](API_TESTING_GUIDE.md)** - API endpoints and testing procedures
- **[CODE_SUMMARY.md](CODE_SUMMARY.md)** - Complete source code listings
- **[DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)** - Navigation guide for all documentation

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/courses | Get all courses |
| GET | /api/courses/{id} | Get single course |
| POST | /api/courses | Create new course |
| PUT | /api/courses/{id} | Update course |
| DELETE | /api/courses/{id} | Delete course |
| GET | /api/health | Health check |

## 📊 Course Model

```typescript
interface Course {
  id: number;              // Auto-generated
  title: string;           // Course name (min 3 chars)
  instructor: string;      // Instructor name (min 2 chars)
  duration: number;        // Hours (1-200)
}
```

## 🛠️ Technology Stack

### Frontend
- Angular 17 (Standalone Components)
- TypeScript 5.5+
- RxJS 7.8+
- Tailwind CSS 4.0+
- Reactive Forms
- HttpClient

### Backend
- .NET Core 9.0
- C# 13
- ASP.NET Core
- Swagger/OpenAPI
- CORS Support

## 🧪 Testing

### API Testing
```bash
# Get all courses
curl http://localhost:5000/api/courses

# Health check
curl http://localhost:5000/api/health

# Create course
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{"title":"Python 101","instructor":"John Doe","duration":40}'
```

## 📝 Sample Data

4 courses are pre-loaded:
1. Angular Fundamentals - John Doe (40 hrs)
2. C# Advanced - Jane Smith (50 hrs)
3. Web Development Basics - Mike Johnson (35 hrs)
4. Database Design - Sarah Williams (45 hrs)

## 🔒 Configuration

### CORS Configuration
Edit `CourseManagementAPI/CourseManagementAPI/Program.cs`:
```csharp
.WithOrigins("http://localhost:4200", "http://your-domain.com")
```

### API URL
Edit `course-management/src/app/services/course.service.ts`:
```typescript
private apiUrl = 'http://localhost:5000/api/courses';
```

## 📦 Build for Production

### Frontend
```bash
cd course-management
npm run build
# Output: dist/course-management/
```

### Backend
```bash
cd CourseManagementAPI/CourseManagementAPI
dotnet build -c Release
dotnet publish -c Release
# Output: bin/Release/net9.0/publish/
```

## 🚀 Deployment

### Frontend Deployment
- Deploy `dist/course-management/` to web server
- Or use static hosting (Vercel, Netlify, GitHub Pages)

### Backend Deployment
- Azure App Service
- AWS Elastic Beanstalk
- Docker container
- Traditional Windows/Linux server

## 🐛 Troubleshooting

### Port Already in Use
```bash
# macOS/Linux - Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 4200
lsof -ti:4200 | xargs kill -9
```

### API Not Responding
1. Ensure API is running: `curl http://localhost:5000/api/health`
2. Check CORS is enabled
3. Verify firewall allows port 5000

### Frontend Shows Blank
1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+Shift+R)
3. Check browser console for errors (F12)

## 📚 Learning Resources

- [Angular 17 Documentation](https://angular.io/docs)
- [RxJS Documentation](https://rxjs.dev/)
- [ASP.NET Core Documentation](https://docs.microsoft.com/aspnet/core/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🔄 Development Workflow

1. **Frontend Changes**: Edit files in `course-management/src/`
2. **Backend Changes**: Edit files in `CourseManagementAPI/`
3. **Start Servers**: Run both in separate terminals
4. **Test**: Use API_TESTING_GUIDE.md
5. **Commit**: Git commit with meaningful messages

## 💡 Future Enhancements

- [ ] Database integration (SQL Server/PostgreSQL)
- [ ] Authentication & Authorization (JWT)
- [ ] Student enrollment tracking
- [ ] Course ratings & reviews
- [ ] Advanced search and filtering
- [ ] File uploads for course materials
- [ ] Email notifications
- [ ] Unit & E2E tests
- [ ] Docker containerization
- [ ] CI/CD pipeline

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for learning and development.

## 📞 Support

For issues or questions:
1. Check the documentation files
2. Review API_TESTING_GUIDE.md for API issues
3. Check FULL_STACK_README.md for setup issues

---

**Status**: ✅ Production Ready
**Version**: 1.0.0
**Last Updated**: April 25, 2026

🚀 **Happy coding!**
