# 📝 Online Examination System (MERN)

A complete full-stack online examination platform built with **MongoDB, Express, React, and Node.js** with an attractive UI, timer-based exams, role-based authentication, and analytics.

## ✨ Features

### 🔐 Authentication & Authorization
- User registration and login
- Role-based access control (Admin/Student)
- JWT token-based authentication
- Secure password hashing with bcryptjs

### 👨‍🎓 Student Features
- Browse available exams
- Take timer-based exams with auto-submit
- View exam results and score
- Check result history with pagination
- View leaderboard rankings
- Search and filter exams by subject

### 👨‍💼 Admin Features
- Create and manage exams
- Add questions with multiple options
- Set exam duration and marks
- View exam analytics and performance
- Manage student results
- Track top performers

### 📊 Advanced Features
- Real-time countdown timer
- Auto-submit when time ends
- Question navigator
- Pagination support
- Search and filter functionality
- Responsive design for all devices
- Score leaderboard
- Detailed analytics dashboard

## 🛠 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password encryption

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## 📦 Project Structure

```
project3/
├── server/                          # Backend
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── models/
│   │   ├── User.js                 # User schema
│   │   ├── Exam.js                 # Exam schema
│   │   ├── Question.js             # Question schema
│   │   └── Result.js               # Result schema
│   ├── controllers/
│   │   ├── authController.js       # Auth logic
│   │   ├── examController.js       # Exam management
│   │   ├── questionController.js   # Question management
│   │   └── resultController.js     # Results & analytics
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── examRoutes.js
│   │   ├── questionRoutes.js
│   │   └── resultRoutes.js
│   ├── middleware/
│   │   ├── auth.js                 # JWT verification
│   │   └── errorHandler.js         # Error handling
│   ├── package.json
│   ├── .env
│   └── server.js                   # Entry point
│
└── client/                          # Frontend
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── Navbar.css
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── StudentDashboard.js
    │   │   ├── AdminDashboard.js
    │   │   ├── ExamList.js
    │   │   ├── ExamAttempt.js
    │   │   ├── Results.js
    │   │   ├── AdminExams.js
    │   │   ├── CreateExam.js
    │   │   ├── EditExam.js
    │   │   ├── Leaderboard.js
    │   │   └── *.css (styles)
    │   ├── context/
    │   │   └── AuthContext.js       # Global auth state
    │   ├── styles/
    │   │   └── global.css
    │   ├── App.js
    │   ├── index.js
    │   └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (local or Atlas)

### Backend Setup

1. **Navigate to server directory:**
```bash
cd server
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file:**
```env
MONGO_URI=mongodb://localhost:27017/exam_system
JWT_SECRET=your_secret_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

4. **Start MongoDB** (if running locally):
```bash
mongod
```

5. **Run the server:**
```bash
npm start        # Production
npm run dev      # Development with nodemon
```

Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory:**
```bash
cd client
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

App opens on `http://localhost:3000`

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Exams
- `GET /api/exams` - Get all exams (with pagination, search, filters)
- `GET /api/exams/:id` - Get single exam
- `POST /api/exams` - Create exam (admin only)
- `PUT /api/exams/:id` - Update exam (admin only)
- `DELETE /api/exams/:id` - Delete exam (admin only)

### Questions
- `POST /api/questions` - Add question (admin only)
- `GET /api/questions/exam/:examId` - Get exam questions
- `PUT /api/questions/:id` - Update question (admin only)
- `DELETE /api/questions/:id` - Delete question (admin only)

### Results
- `POST /api/results/submit` - Submit exam (student)
- `GET /api/results/my-results` - Get user results
- `GET /api/results/details/:id` - Get result details
- `GET /api/results/exam/:examId/analytics` - Exam analytics (admin)
- `GET /api/results/leaderboard` - Get leaderboard

## 👥 Demo Accounts

### Student Account
- Email: `student@exam.com`
- Password: `password123`

### Admin Account
- Email: `admin@exam.com`
- Password: `password123`

## 🎯 How to Use

### For Students
1. **Register/Login** with your credentials
2. **View Exams** - Browse available exams
3. **Attempt Exam** - Start exam and answer questions
4. **Auto-Submit** - Exam automatically submits when timer ends
5. **View Results** - Check score, percentage, and detailed answers
6. **Check Leaderboard** - See how you rank against others

### For Admins
1. **Login** with admin credentials
2. **Create Exam** - Set title, duration, marks, passing criteria
3. **Add Questions** - Add questions with 4 options and mark correct answer
4. **Manage Exams** - Edit, update, or delete exams
5. **View Analytics** - See exam performance and top performers
6. **Student Results** - Monitor student attempts and scores

## 🎨 UI Features

- **Modern Gradient Design** - Purple to violet gradient theme
- **Responsive Layout** - Works on desktop, tablet, and mobile
- **Interactive Timer** - Shows remaining time with warning color
- **Question Navigator** - Visual indicator for attempted vs unattempted questions
- **Real-time Feedback** - Instant success/error messages
- **Animated Transitions** - Smooth hover effects and transitions
- **Accessibility** - Proper form labels and semantic HTML

## 📊 Database Design

### User Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin/student),
  createdAt: Date
}
```

### Exam Collection
```javascript
{
  title: String,
  description: String,
  subject: String,
  duration: Number,
  totalMarks: Number,
  passingMarks: Number,
  instructions: String,
  createdBy: ObjectId,
  questionCount: Number,
  isActive: Boolean,
  createdAt: Date
}
```

### Question Collection
```javascript
{
  examId: ObjectId,
  questionText: String,
  options: Array,
  correctAnswer: Number,
  marks: Number,
  explanation: String,
  createdAt: Date
}
```

### Result Collection
```javascript
{
  userId: ObjectId,
  examId: ObjectId,
  score: Number,
  totalMarks: Number,
  percentage: Number,
  status: String (pass/fail),
  answers: Array,
  timeSpent: Number,
  submittedAt: Date
}
```

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - bcryptjs with salt rounds
- **Role-based Access** - Admin and student roles
- **Protected Routes** - Frontend route protection
- **Error Handling** - Proper error responses
- **Input Validation** - Server-side validation

## 📈 Scaling Suggestions

- Add Redis for session management
- Implement rate limiting
- Add email notifications
- Video explanations for questions
- AI-based question recommendations
- Mobile app with React Native
- Real-time notifications with Socket.io
- Advanced analytics with charts

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## 📝 License

This project is open source and available under the MIT License.

## 🎉 Success Tips

1. **For Students:**
   - Read questions carefully
   - Manage time effectively
   - Review answers before submitting

2. **For Admins:**
   - Provide clear instructions
   - Set realistic passing criteria
   - Monitor student performance

3. **For Developers:**
   - Use environment variables for secrets
   - Follow RESTful API conventions
   - Test all endpoints thoroughly
   - Document the code

## 📞 Support

For issues or questions, please open an issue on the repository.

---

**Built with ❤️ for online learning and assessment**

Happy Coding! 🚀
