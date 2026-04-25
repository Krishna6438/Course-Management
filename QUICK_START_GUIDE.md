# 🚀 Course Management Application - Quick Start Guide

## ✅ Application Status: FULLY FUNCTIONAL

Both the frontend and backend are now running and communicating successfully!

---

## 📍 CURRENT SERVERS

### API Server (Running ✓)
- **URL**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health ✅
- **Swagger Docs**: http://localhost:5000/swagger/index.html
- **Terminal ID**: 068b741a-d281-452f-b584-692d70a50404

### Frontend Server (Running ✓)
- **URL**: http://localhost:4200
- **Served from**: `/Users/krishnasharma/Desktop/Day04/course-management/dist/course-management`
- **Terminal ID**: 3a321639-814b-4d2f-baef-477f74b5fd3e

---

## 🎯 ACCESSING THE APPLICATION

### Option 1: Via Browser
Open your web browser and visit:
```
http://localhost:4200
```

### Option 2: Direct API Testing
Test the API directly with curl:

#### Get All Courses
```bash
curl http://localhost:5000/api/courses
```

#### Add New Course
```bash
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Python Programming",
    "instructor": "Bob Wilson",
    "duration": 60
  }'
```

#### Delete Course
```bash
curl -X DELETE http://localhost:5000/api/courses/1
```

---

## 📊 SAMPLE DATA (Pre-loaded in API)

| ID | Course | Instructor | Duration |
|----|--------|------------|----------|
| 1 | Angular Fundamentals | John Doe | 40 hrs |
| 2 | C# Advanced | Jane Smith | 50 hrs |
| 3 | Web Development Basics | Mike Johnson | 35 hrs |
| 4 | Database Design | Sarah Williams | 45 hrs |

---

## 🧪 TESTING THE APPLICATION

### Test Case 1: View All Courses
1. Open http://localhost:4200
2. The dashboard should display all 4 sample courses in a table
3. **Expected**: Blue "Course Catalog" card on the left with course list

### Test Case 2: Add a New Course
1. Fill in the form on the right side:
   - **Title**: "Machine Learning Basics"
   - **Instructor**: "Alice Brown"
   - **Duration**: 55
2. Click "✅ Add Course"
3. **Expected**: 
   - Form clears
   - Success message appears
   - New course appears in the table with ID 5

### Test Case 3: Delete a Course
1. Click "🗑️ Delete" button on any course row
2. Confirm the deletion
3. **Expected**: 
   - Course disappears from the table
   - Loading spinner appears briefly

### Test Case 4: Form Validation
1. Try to submit with empty fields
2. **Expected**: Form shows error messages
3. Try to add a course with:
   - Title: "AB" (less than 3 chars)
   - **Expected**: Error "Title must be at least 3 characters"

### Test Case 5: Real-time Updates
1. Open the app in two browser windows
2. Add a course in one window
3. **Expected**: The other window updates automatically (if you refresh)

---

## 🔍 VERIFICATION COMMANDS

### Verify API Health
```bash
curl -s http://localhost:5000/api/health | json_pp
# Expected Response:
# {
#   "status" : "API is running",
#   "timestamp" : "2026-04-25T12:25:06.99267Z"
# }
```

### Verify Courses Endpoint
```bash
curl -s http://localhost:5000/api/courses | json_pp
# Expected: Array of 4 courses
```

### Verify Frontend is Serving
```bash
curl -s http://localhost:4200 | head -20
# Expected: HTML content of the Angular app
```

### Check Active Ports
```bash
# macOS/Linux
lsof -i :5000    # API port
lsof -i :4200    # Frontend port
```

---

## 📁 PROJECT LOCATIONS

### Frontend (Angular 17)
```
/Users/krishnasharma/Desktop/Day04/course-management/
├── src/app/
│   ├── components/
│   │   ├── course-dashboard/
│   │   ├── course-list/
│   │   └── add-course/
│   ├── services/
│   │   └── course.service.ts
│   └── models/
│       └── course.model.ts
└── dist/course-management/ (Built files)
```

### Backend (.NET Core)
```
/Users/krishnasharma/Desktop/Day04/CourseManagementAPI/
└── CourseManagementAPI/
    ├── Controllers/
    │   └── CoursesController.cs
    ├── Models/
    │   └── Course.cs
    └── Program.cs
```

---

## 🛠️ STOPPING THE SERVERS

### Stop API Server
```bash
# In Terminal with ID: 068b741a-d281-452f-b584-692d70a50404
# Press: Ctrl + C
```

### Stop Frontend Server
```bash
# In Terminal with ID: 3a321639-814b-4d2f-baef-477f74b5fd3e
# Press: Ctrl + C
```

---

## 🔄 RESTARTING THE SERVERS

### Restart API
```bash
cd /Users/krishnasharma/Desktop/Day04/CourseManagementAPI/CourseManagementAPI
dotnet run
```

### Rebuild Frontend
```bash
cd /Users/krishnasharma/Desktop/Day04/course-management
npm run build
```

### Restart Frontend Server
```bash
cd /Users/krishnasharma/Desktop/Day04/course-management
npx http-server dist/course-management -p 4200 -c-1
```

---

## 🎨 UI FEATURES

### Dashboard Layout
```
┌─────────────────────────────────────┐
│     🎓 Course Management Dashboard   │
│     Manage your courses efficiently  │
└─────────────────────────────────────┘

┌───────────────────────────┬──────────────────┐
│  📚 Course Catalog        │  ➕ Add New Course│
│  ┌─────────────────────┐  │  ┌──────────────┐│
│  │ ID │ Title │ Instr │  │  │ Form Fields  ││
│  ├─────────────────────┤  │  │ - Title      ││
│  │ #1 │ Angular│ John  │  │  │ - Instructor ││
│  │    │        │ Doe   │  │  │ - Duration   ││
│  │ 🗑️ Delete           │  │  │              ││
│  │ #2 │ C#     │ Jane  │  │  │ Add Course   ││
│  │    │ Advanced│ Smith │  │  │ Button       ││
│  │ 🗑️ Delete           │  │  └──────────────┘│
│  └─────────────────────┘  │                  │
└───────────────────────────┴──────────────────┘
```

### Key UI Components

**Course Catalog (Left Side)**
- Blue gradient header with 📚 icon
- Responsive data table
- Delete buttons with confirmation
- Loading spinner
- Empty state message

**Add Course Form (Right Side)**
- Green gradient header with ➕ icon
- Input fields with validation
- Real-time error messages
- Submit button (disabled when invalid)
- Success message notification

**Dashboard Container**
- Professional gradient background
- Error message banner (dismissible)
- Responsive grid layout
- Footer with credits

---

## 🚨 TROUBLESHOOTING

### Issue: "Failed to load courses"
**Solution**: Make sure API is running on port 5000
```bash
# Check if API is running
curl http://localhost:5000/api/health
```

### Issue: "Cannot POST /api/courses"
**Solution**: Verify CORS is enabled in Program.cs
- Check that origin `http://localhost:4200` is allowed
- Restart the API server

### Issue: "Page shows blank"
**Solution**: 
1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+Shift+R)
3. Check browser console (F12) for errors

### Issue: "Port 5000 already in use"
```bash
# Kill process on port 5000 (macOS/Linux)
lsof -ti:5000 | xargs kill -9

# Or use a different port in launchSettings.json
```

### Issue: "Port 4200 already in use"
```bash
# Kill process on port 4200 (macOS/Linux)
lsof -ti:4200 | xargs kill -9

# Or start server on different port
npx http-server dist/course-management -p 5555
```

---

## 📊 API RESPONSE EXAMPLES

### GET /api/courses (Success)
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

### POST /api/courses (Success - 201 Created)
```json
{
  "id": 5,
  "title": "Machine Learning Basics",
  "instructor": "Alice Brown",
  "duration": 55
}
```

### DELETE /api/courses/1 (Success - 204 No Content)
```
[Empty Body]
```

### Error Response (Course not found - 404)
```json
{
  "message": "Course with ID 999 not found"
}
```

---

## 🔐 CORS Configuration

Currently allows requests from: `http://localhost:4200`

To add more origins, edit `/Users/krishnasharma/Desktop/Day04/CourseManagementAPI/CourseManagementAPI/Program.cs`:

```csharp
.WithOrigins(
  "http://localhost:4200",
  "http://your-domain.com",
  "https://your-domain.com"
)
```

---

## 📚 DOCUMENTATION FILES

All documentation is in `/Users/krishnasharma/Desktop/Day04/`:

1. **FULL_STACK_README.md** - Comprehensive documentation
2. **CODE_SUMMARY.md** - Complete code listings
3. **QUICK_START_GUIDE.md** - This file

---

## ✨ KEY TECHNOLOGIES

### Frontend
- Angular 17 (Standalone Components)
- TypeScript
- RxJS (Observables, BehaviorSubject)
- Reactive Forms
- Tailwind CSS
- HttpClient

### Backend
- .NET Core 9.0
- C#
- ASP.NET Core Web API
- CORS Support
- Swagger/OpenAPI
- In-Memory Storage

---

## 🎯 NEXT STEPS

### For Development
1. ✅ App is running - test all features
2. Try adding/deleting courses
3. Verify real-time updates
4. Test form validation

### For Enhancement
- [ ] Add database integration
- [ ] Implement authentication
- [ ] Add course search/filter
- [ ] Add course categories
- [ ] Add ratings system
- [ ] Add file uploads

### For Deployment
- [ ] Build for production: `npm run build`
- [ ] Configure API URL for production
- [ ] Set up database
- [ ] Enable HTTPS
- [ ] Deploy to cloud (Azure, AWS, etc.)

---

## 🆘 NEED HELP?

Check these resources:
- **Angular Docs**: https://angular.io/docs
- **RxJS Docs**: https://rxjs.dev/
- **ASP.NET Core**: https://docs.microsoft.com/aspnet/core
- **Tailwind CSS**: https://tailwindcss.com/docs

---

## 📝 NOTES

- Data is stored in-memory (resets on API restart)
- CORS is enabled for development only
- Remove HTTPS redirect for development
- Swagger UI available at http://localhost:5000/swagger

---

**Created**: April 25, 2026
**Status**: ✅ FULLY FUNCTIONAL
**Frontend**: Running on http://localhost:4200
**API**: Running on http://localhost:5000

---

