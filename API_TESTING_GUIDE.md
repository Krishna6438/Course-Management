# 🧪 API Testing Guide - Course Management Application

## 📍 API Base URL
```
http://localhost:5000/api
```

---

## ✅ API ENDPOINTS

### 1️⃣ GET /api/courses - Get All Courses

**Request**
```bash
curl -X GET http://localhost:5000/api/courses \
  -H "Content-Type: application/json"
```

**Response (200 OK)**
```json
[
  {
    "id": 1,
    "title": "Angular Fundamentals",
    "instructor": "John Doe",
    "duration": 40
  },
  {
    "id": 2,
    "title": "C# Advanced",
    "instructor": "Jane Smith",
    "duration": 50
  },
  {
    "id": 3,
    "title": "Web Development Basics",
    "instructor": "Mike Johnson",
    "duration": 35
  },
  {
    "id": 4,
    "title": "Database Design",
    "instructor": "Sarah Williams",
    "duration": 45
  }
]
```

---

### 2️⃣ GET /api/courses/{id} - Get Single Course

**Request**
```bash
curl -X GET http://localhost:5000/api/courses/1 \
  -H "Content-Type: application/json"
```

**Response (200 OK)**
```json
{
  "id": 1,
  "title": "Angular Fundamentals",
  "instructor": "John Doe",
  "duration": 40
}
```

**Response (404 Not Found)**
```json
{
  "message": "Course with ID 999 not found"
}
```

---

### 3️⃣ POST /api/courses - Create New Course

**Request**
```bash
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Python Programming",
    "instructor": "Bob Wilson",
    "duration": 60
  }'
```

**Request Body Validation**
- `title` (string, required): Min 1 character
- `instructor` (string, required): Min 1 character
- `duration` (number, required): Min 1, Max 200

**Response (201 Created)**
```json
{
  "id": 5,
  "title": "Python Programming",
  "instructor": "Bob Wilson",
  "duration": 60
}
```

**Response (400 Bad Request - Invalid Data)**
```json
{
  "errors": {
    "title": ["The Title field is required"]
  },
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400
}
```

---

### 4️⃣ PUT /api/courses/{id} - Update Course

**Request**
```bash
curl -X PUT http://localhost:5000/api/courses/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Advanced Angular",
    "instructor": "Updated Instructor",
    "duration": 50
  }'
```

**Response (200 OK)**
```json
{
  "id": 1,
  "title": "Advanced Angular",
  "instructor": "Updated Instructor",
  "duration": 50
}
```

**Response (404 Not Found)**
```json
{
  "message": "Course with ID 999 not found"
}
```

---

### 5️⃣ DELETE /api/courses/{id} - Delete Course

**Request**
```bash
curl -X DELETE http://localhost:5000/api/courses/1 \
  -H "Content-Type: application/json"
```

**Response (204 No Content)**
```
[Empty body]
```

**Response (404 Not Found)**
```json
{
  "message": "Course with ID 999 not found"
}
```

---

### 6️⃣ GET /api/health - Health Check

**Request**
```bash
curl -X GET http://localhost:5000/api/health \
  -H "Content-Type: application/json"
```

**Response (200 OK)**
```json
{
  "status": "API is running",
  "timestamp": "2026-04-25T12:25:06.99267Z"
}
```

---

## 🧪 COMPLETE TEST SCENARIOS

### Scenario 1: Create and Retrieve Course

```bash
# Step 1: Create new course
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "React Fundamentals",
    "instructor": "Emma Davis",
    "duration": 45
  }'

# Expected Response:
# {
#   "id": 5,
#   "title": "React Fundamentals",
#   "instructor": "Emma Davis",
#   "duration": 45
# }

# Step 2: Retrieve the created course
curl -X GET http://localhost:5000/api/courses/5 \
  -H "Content-Type: application/json"

# Expected Response: Same as above
```

---

### Scenario 2: Update and Verify

```bash
# Step 1: Update course
curl -X PUT http://localhost:5000/api/courses/5 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Advanced React",
    "instructor": "Emma Davis",
    "duration": 55
  }'

# Step 2: Get all courses to verify
curl -X GET http://localhost:5000/api/courses \
  -H "Content-Type: application/json"

# Expected: Course #5 now has title "Advanced React" and duration 55
```

---

### Scenario 3: Delete Course

```bash
# Step 1: Delete course
curl -X DELETE http://localhost:5000/api/courses/5 \
  -H "Content-Type: application/json"

# Expected Response: 204 No Content (empty body)

# Step 2: Try to retrieve deleted course
curl -X GET http://localhost:5000/api/courses/5 \
  -H "Content-Type: application/json"

# Expected Response: 404 Not Found
# {
#   "message": "Course with ID 5 not found"
# }

# Step 3: Verify it's removed from list
curl -X GET http://localhost:5000/api/courses \
  -H "Content-Type: application/json"

# Expected: Only 4 courses in array
```

---

### Scenario 4: Validation Testing

```bash
# Test 1: Missing required field
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Incomplete Course",
    "duration": 40
  }'
# Expected: 400 Bad Request (missing instructor)

# Test 2: Invalid duration (negative)
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Invalid Duration",
    "instructor": "Test",
    "duration": -5
  }'
# Expected: 400 Bad Request or accepted (depends on validation)

# Test 3: Excessive duration (over 200)
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Too Long Course",
    "instructor": "Test",
    "duration": 500
  }'
# Expected: May be accepted or rejected based on backend validation
```

---

## 🔄 CORS Testing

### Verify CORS Headers

```bash
# Make OPTIONS request to check CORS headers
curl -X OPTIONS http://localhost:5000/api/courses \
  -H "Origin: http://localhost:4200" \
  -H "Access-Control-Request-Method: POST" \
  -v
```

**Expected Response Headers**
```
Access-Control-Allow-Origin: http://localhost:4200
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: *
```

---

## 📊 RESPONSE STATUS CODES

| Status | Meaning | Example |
|--------|---------|---------|
| **200** | OK | GET request successful |
| **201** | Created | POST request successful |
| **204** | No Content | DELETE successful |
| **400** | Bad Request | Invalid input data |
| **404** | Not Found | Course ID doesn't exist |
| **500** | Server Error | Internal server error |

---

## 🧪 USING POSTMAN

### Import Collection

1. Open Postman
2. Click **Import** → **Paste raw text**
3. Copy the following:

```json
{
  "info": {
    "name": "Course Management API",
    "version": "1.0"
  },
  "item": [
    {
      "name": "Get All Courses",
      "request": {
        "method": "GET",
        "url": "{{baseUrl}}/courses",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ]
      }
    },
    {
      "name": "Get Course by ID",
      "request": {
        "method": "GET",
        "url": "{{baseUrl}}/courses/1",
        "header": []
      }
    },
    {
      "name": "Create Course",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/courses",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\"title\": \"New Course\", \"instructor\": \"John\", \"duration\": 40}"
        }
      }
    },
    {
      "name": "Update Course",
      "request": {
        "method": "PUT",
        "url": "{{baseUrl}}/courses/1",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\"title\": \"Updated\", \"instructor\": \"Jane\", \"duration\": 50}"
        }
      }
    },
    {
      "name": "Delete Course",
      "request": {
        "method": "DELETE",
        "url": "{{baseUrl}}/courses/1",
        "header": []
      }
    },
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "{{baseUrl}}/health",
        "header": []
      }
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:5000/api"
    }
  ]
}
```

---

## 🔧 ADVANCED TESTING WITH BASH SCRIPT

Save as `test-api.sh`:

```bash
#!/bin/bash

BASE_URL="http://localhost:5000/api"

echo "🧪 Testing Course Management API"
echo "================================="

# Test 1: Health Check
echo -e "\n1️⃣ Health Check"
curl -s "$BASE_URL/health" | json_pp

# Test 2: Get All Courses
echo -e "\n2️⃣ Get All Courses"
curl -s "$BASE_URL/courses" | json_pp

# Test 3: Get Single Course
echo -e "\n3️⃣ Get Single Course (ID: 1)"
curl -s "$BASE_URL/courses/1" | json_pp

# Test 4: Create Course
echo -e "\n4️⃣ Create New Course"
NEW_COURSE=$(curl -s -X POST "$BASE_URL/courses" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Course",
    "instructor": "Test Instructor",
    "duration": 30
  }')
echo "$NEW_COURSE" | json_pp
NEW_ID=$(echo "$NEW_COURSE" | grep -o '"id":[0-9]*' | grep -o '[0-9]*')

# Test 5: Update Course
echo -e "\n5️⃣ Update Course (ID: $NEW_ID)"
curl -s -X PUT "$BASE_URL/courses/$NEW_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Test Course",
    "instructor": "Updated Instructor",
    "duration": 40
  }' | json_pp

# Test 6: Delete Course
echo -e "\n6️⃣ Delete Course (ID: $NEW_ID)"
curl -s -X DELETE "$BASE_URL/courses/$NEW_ID" \
  -w "\nStatus: %{http_code}\n"

echo -e "\n✅ API Testing Complete!"
```

Run the script:
```bash
chmod +x test-api.sh
./test-api.sh
```

---

## 📈 PERFORMANCE METRICS

### Sample Response Times (on localhost)

| Endpoint | Method | Response Time |
|----------|--------|----------------|
| /api/health | GET | ~5ms |
| /api/courses | GET | ~10ms |
| /api/courses | POST | ~15ms |
| /api/courses/{id} | PUT | ~12ms |
| /api/courses/{id} | DELETE | ~8ms |

---

## 🔐 SECURITY NOTES

Current configuration for **development only**:

1. **CORS**: Allows `http://localhost:4200`
2. **HTTPS Redirect**: Disabled for development
3. **Validation**: Basic input validation only
4. **Authentication**: Not implemented

### For Production

Add these before deploying:
- [ ] Enable HTTPS/TLS
- [ ] Implement JWT authentication
- [ ] Add rate limiting
- [ ] Validate all inputs strictly
- [ ] Add database security
- [ ] Enable logging and monitoring
- [ ] Use environment variables for secrets

---

## 📚 ADDITIONAL RESOURCES

- **Swagger UI**: http://localhost:5000/swagger/index.html
- **OpenAPI Spec**: http://localhost:5000/openapi/v1.json
- **API Health**: http://localhost:5000/api/health

---

**Last Updated**: April 25, 2026
**API Version**: 1.0
**Status**: ✅ Ready for Testing

