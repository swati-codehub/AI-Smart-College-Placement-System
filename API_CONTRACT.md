# API Contract – Phase 1

## Base URL
http://localhost:5000/api

## 1. Authentication APIs

### Student Registration
- Method: POST
- Endpoint: /auth/register

Request Body:
{
  "name": "Student Name",
  "email": "student@example.com",
  "rollNumber": "101",
  "password": "password123"
}

Response:
- Account created successfully
- Duplicate email or roll number error

### Student/Admin Login
- Method: POST
- Endpoint: /auth/login

Request Body:
{
  "email": "student@example.com",
  "password": "password123"
}

Response:
- Authentication token
- User details
- User role

Note:
Admin accounts will not have public registration.

## 2. Student Profile APIs

### Get Student Profile
- Method: GET
- Endpoint: /students/profile
- Authentication: Required

### Update Student Profile
- Method: PATCH
- Endpoint: /students/profile
- Authentication: Required

Request Body:
{
  "phone": "9876543210",
  "branch": "Computer Science",
  "course": "B.Tech",
  "graduationYear": 2027,
  "skills": ["JavaScript", "Python"]
}

## 3. Resume APIs

### Upload Resume
- Method: POST
- Endpoint: /students/resume
- Authentication: Required
- Content-Type: multipart/form-data
- Field name: resume

### Get Resume
- Method: GET
- Endpoint: /students/resume
- Authentication: Required

## 4. Authentication Rules

- Passwords must be hashed before storage.
- Protected APIs require a valid authentication token.
- Students can access only their own profiles.
- Admin access must be role-based.
- Email and student roll number must be unique.

## 5. General API Rules

- Use JSON for normal request and response data.
- Use appropriate HTTP status codes.
- Return clear success and error messages.
- Never expose passwords in API responses.
-