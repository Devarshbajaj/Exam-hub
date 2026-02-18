# 🚀 Quick Start Guide

## Fastest Way to Run the Project

### Terminal 1 - Start Backend

```bash
cd server
npm install
# Make sure MongoDB is running
npm start
```

Server starts at: `http://localhost:5000`

### Terminal 2 - Start Frontend

```bash
cd client
npm install
npm start
```

App opens at: `http://localhost:3000`

## Demo Accounts to Try

### Student Demo
- Email: `student@exam.com`
- Password: `password123`

### Admin Demo  
- Email: `admin@exam.com`
- Password: `password123`

## Key Features to Test

### As Admin:
1. Login with admin account
2. Go to "Manage Exams"
3. Create a new exam (e.g., "Math Final")
4. Add 5-10 questions
5. Save and view the created exam

### As Student:
1. Login with student account
2. Browse exams in "Exams" tab
3. Click "Start Exam" to attempt
4. Answer questions (timer is ticking!)
5. Click "Submit Exam" when done
6. View results in "My Results"
7. Check leaderboard rankings

## Important Notes

⚠️ **Make sure MongoDB is running!**

If using local MongoDB:
```bash
mongod
```

Or use MongoDB Atlas connection string in `.env`

## Troubleshooting

### Port already in use?
- Change PORT in `server/.env` (default: 5000)
- React will auto-detect next port

### MongoDB connection error?
- Check if MongoDB is running
- Verify MONGO_URI in `.env`

### npm install issues?
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## Project Highlights

✅ Full MERN Stack Implementation
✅ Timer-based Exams with Auto-Submit
✅ Role-Based Authentication (Admin/Student)
✅ Responsive & Modern UI Design
✅ Complete Admin Dashboard
✅ Student Results & Analytics
✅ Leaderboard System
✅ Search & Filter Functionality
✅ Proper Error Handling
✅ Database Relationships

## Next Steps

1. Explore the codebase
2. Understand the project structure
3. Test all features
4. Customize according to requirements
5. Deploy to production

**Happy coding! 🎉**
