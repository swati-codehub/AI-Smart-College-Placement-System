# AI-Powered College Placement Management System

## 1. Project Overview
An AI-powered platform to simplify college placement activities, student management, and recruitment processes.

## 2. Technology Stack

### Frontend
- React Native
- Expo
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### AI/ML
- Python
- Scikit-learn

## 3. Project Structure

```text
College-Placement-System/
├── frontend/
│   ├── src/
│   │   ├── screens/
│   │   ├── components/
│   │   ├── navigation/
│   │   ├── services/
│   │   ├── context/
│   │   └── utils/
│   └── App.js
│
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   └── server.js
│
└── ai-ml/
```

## 4. Phase 1: Student Management & Authentication

- Student Registration
- Student Login
- Admin Authentication
- Student Profile Management
- Resume Upload
- Authentication & Authorization

## 5. Registration Details

- Full Name
- College Email
- Roll Number
- Password
- Confirm Password

## 6. Student Profile Details

- Phone Number
- Branch
- Course
- Graduation Year
- Skills
- Resume

## 7. Database

MongoDB Collection: `users`

Important fields:
- name
- email (unique)
- rollNumber (unique for students)
- password (hashed)
- role (student/admin)
- phone
- branch
- course
- graduationYear
- skills
- resume
