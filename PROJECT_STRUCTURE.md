# 📁 Online Examination System - Project Structure

## 🎯 Project Overview
```
project3/
├── server/                    # Backend (Node.js + Express)
├── client/                    # Frontend (React)
├── Documentation files
└── Configuration files
```

---

## 📦 Backend Structure (server/)

```
server/
│
├── server.js                  # Main server entry point
├── package.json              # Backend dependencies
├── .env                      # Environment variables (MongoDB, JWT)
├── setup.js                  # Demo account setup script
│
├── config/
│   └── db.js                # MongoDB connection configuration
│
├── models/                   # Database schemas
│   ├── User.js              # User schema (name, email, password, role)
│   ├── Exam.js              # Exam schema (title, duration, marks)
│   ├── Question.js          # Question schema (text, options, answer)
│   └── Result.js            # Result schema (score, percentage, status)
│
├── controllers/              # Business logic
│   ├── authController.js    # Login, Register, Authentication
│   ├── examController.js    # Create, Read, Update, Delete exams
│   ├── questionController.js # Manage questions for exams
│   └── resultController.js  # Submit exams, Calculate results, Analytics
│
├── middleware/               # Request processing
│   ├── auth.js              # JWT verification, Role-based access
│   └── errorHandler.js      # Centralized error handling
│
├── routes/                   # API endpoints
│   ├── authRoutes.js        # /api/auth (register, login, getMe)
│   ├── examRoutes.js        # /api/exams (CRUD operations)
│   ├── questionRoutes.js    # /api/questions (manage questions)
│   └── resultRoutes.js      # /api/results (submit, analytics)
│
└── node_modules/            # Backend dependencies (144 packages)
```

---

## 🎨 Frontend Structure (client/)

```
client/
│
├── package.json             # Frontend dependencies (React, Axios, Router)
├── public/
│   └── index.html          # Main HTML file
│
├── src/
│   ├── index.js            # React entry point
│   ├── App.js              # Main routing component
│   │
│   ├── context/
│   │   └── AuthContext.js  # Global authentication state & functions
│   │
│   ├── components/
│   │   ├── Navbar.js       # Navigation bar (responsive, role-based)
│   │   └── ProtectedRoute.js # Route protection for authenticated users
│   │
│   ├── pages/              # Full page components
│   │   ├── Login.js        # User authentication page
│   │   ├── Register.js     # User registration page
│   │   ├── StudentDashboard.js    # Student home page
│   │   ├── AdminDashboard.js      # Admin home page
│   │   ├── ExamList.js     # Browse & filter exams
│   │   ├── ExamAttempt.js  # Timed exam interface
│   │   ├── Results.js      # View past results
│   │   ├── AdminExams.js   # Admin exam management
│   │   ├── CreateExam.js   # Multi-step exam creation
│   │   ├── EditExam.js     # Edit exam & questions
│   │   └── Leaderboard.js  # Top performers ranking
│   │
│   └── styles/             # CSS files
│       ├── global.css      # Global styles & variables
│       ├── App.css         # App component styles
│       ├── pages/          # Page-specific styles
│       └── components/     # Component-specific styles
│
└── node_modules/           # Frontend dependencies (1,302 packages)
```

---

## 🔌 API Endpoints

### **Auth Routes** (`/api/auth`)
```
POST   /register           Register new user
POST   /login              Login user
GET    /me                 Get current user (protected)
```

### **Exam Routes** (`/api/exams`)
```
GET    /                   Get all exams (with pagination, search)
GET    /:id                Get single exam details
POST   /                   Create new exam (admin only)
PUT    /:id                Update exam (admin only)
DELETE /:id                Delete exam (admin only)
```

### **Question Routes** (`/api/questions`)
```
GET    /exam/:examId       Get questions for an exam
POST   /                   Add question to exam (admin)
PUT    /:id                Update question (admin)
DELETE /:id                Delete question (admin)
```

### **Result Routes** (`/api/results`)
```
POST   /submit             Submit exam and calculate results
GET    /                   Get user's result history
GET    /:id                Get detailed result view
GET    /exam/:examId/analytics  Get exam statistics (admin)
GET    /leaderboard        Get top performers
```

---

## 🗄️ Database Schema (MongoDB)

### **Collections**

#### 1. **users** collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "student" | "admin",
  createdAt: Date
}
```

#### 2. **exams** collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  subject: String,
  duration: Number (minutes),
  totalMarks: Number,
  passingMarks: Number,
  createdBy: ObjectId (ref: User),
  questionCount: Number,
  isActive: Boolean,
  createdAt: Date
}
```

#### 3. **questions** collection
```javascript
{
  _id: ObjectId,
  examId: ObjectId (ref: Exam),
  questionText: String,
  options: [String, String, String, String],
  correctAnswer: Number (0-3),
  marks: Number,
  explanation: String,
  createdAt: Date
}
```

#### 4. **results** collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  examId: ObjectId (ref: Exam),
  score: Number,
  totalMarks: Number,
  percentage: Number,
  status: "pass" | "fail",
  answers: [{
    questionId: ObjectId,
    selectedAnswer: Number,
    isCorrect: Boolean
  }],
  timeSpent: Number (seconds),
  submittedAt: Date
}
```

---

## 🔐 Authentication Flow

```
User Login
    ↓
POST /api/auth/login (email, password)
    ↓
Server validates email & password with bcryptjs
    ↓
Server generates JWT token (expires in 7 days)
    ↓
Token sent to frontend
    ↓
Frontend stores JWT in localStorage
    ↓
Frontend adds token to every API request header
    ↓
Authorization: Bearer {token}
```

---

## 📁 Key Files Explained

| File | Purpose |
|------|---------|
| `server.js` | Express server setup, route registration, error handling |
| `config/db.js` | MongoDB connection using Mongoose |
| `models/User.js` | User schema with password hashing middleware |
| `controllers/authController.js` | JWT token generation & user authentication |
| `middleware/auth.js` | JWT verification for protected routes |
| `context/AuthContext.js` | Global React state for authentication |
| `App.js` | Main client routing and layout |
| `pages/Login.js` | Demo account buttons (student/admin quick login) |

---

## 🚀 How to Run

### **Start Backend**
```bash
cd server
npm install        # (already done)
npm start          # Runs on port 5000
```

### **Start Frontend**
```bash
cd client
npm install        # (already done)
npm start          # Runs on port 3000
```

### **Create Demo Accounts**
```bash
# Backend setup endpoint
GET http://localhost:5000/api/setup

# Or via setup script
cd server
node setup.js
```

---

## 📊 Credentials

**Student Account**
- Email: `student@exam.com`
- Password: `password123`

**Admin Account**
- Email: `admin@exam.com`
- Password: `password123`

---

## 📝 Technology Stack

| Layer | Technology |
|-------|------------|
| **Database** | MongoDB (NoSQL) |
| **Backend** | Node.js + Express.js |
| **Authentication** | JWT + bcryptjs |
| **Frontend** | React 18.2 |
| **HTTP Client** | Axios |
| **State Management** | React Context API |
| **Routing** | React Router v6 |
| **Styling** | CSS3 (Flexbox, Grid) |

---

## ✅ Project Status

- ✅ Backend: Complete (21 files)
- ✅ Frontend: Complete (28+ files)
- ✅ Database: Configured (MongoDB)
- ✅ API: 19 endpoints implemented
- ✅ Authentication: Fully functional
- ✅ Demo accounts: Created
- ✅ Styling: Professional UI

---

*Generated: February 2026*
*Online Examination System - MERN Stack*
