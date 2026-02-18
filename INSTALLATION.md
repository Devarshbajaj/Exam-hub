# 🎯 Setup Instructions (Step-by-Step)

## Prerequisites Check ✅

Before starting, make sure you have:
- [ ] Node.js installed (v14 or higher) - Download from nodejs.org
- [ ] MongoDB installed OR MongoDB Atlas account
- [ ] A code editor (VS Code recommended)
- [ ] Git (optional, for cloning)

---

## Step 1: Check Node.js Installation

Open terminal/command prompt and run:
```bash
node --version
npm --version
```

You should see version numbers. If not, install Node.js first.

---

## Step 2: Navigate to Project

```bash
cd C:\Users\ASUS\OneDrive\Desktop\project3
```

Or open the folder in VS Code.

---

## Step 3: Setup Backend

### 3.1 Install Backend Dependencies

```bash
cd server
npm install
```

Wait for installation to complete (2-3 minutes).

### 3.2 Configure Environment

The `.env` file is already created with:
```
MONGO_URI=mongodb://localhost:27017/exam_system
JWT_SECRET=your_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
```

**Change this if using MongoDB Atlas:**
Replace the MONGO_URI with your connection string:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/exam_system?retryWrites=true&w=majority
```

### 3.3 Start Backend

```bash
npm start
```

You should see:
```
Server is running on port 5000
MongoDB Connected: localhost
```

**Keep this terminal open!** ⚠️

---

## Step 4: Setup Frontend

### 4.1 Open New Terminal

Open a **NEW** terminal/command prompt window.

### 4.2 Navigate to Client

```bash
cd C:\Users\ASUS\OneDrive\Desktop\project3\client
```

### 4.3 Install Frontend Dependencies

```bash
npm install
```

Wait for installation (3-5 minutes).

### 4.4 Start Frontend

```bash
npm start
```

The app should automatically open in your browser at:
```
http://localhost:3000
```

If it doesn't open automatically, go to that URL manually.

---

## Step 5: MongoDB Setup (Optional)

If you're using local MongoDB:

### Windows
1. Download MongoDB Community Edition
2. Run the installer
3. Choose "Install MongoDB as a Service"
4. MongoDB should start automatically

### Mac
```bash
brew install mongodb-community
brew services start mongodb-community
```

### Linux
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

**OR use MongoDB Atlas (Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string
5. Replace MONGO_URI in `.env`

---

## Step 6: Test the Application

### 6.1 Go to Login Page
You should already be at `http://localhost:3000`

### 6.2 Try Demo Login

**Student Demo:**
- Email: `student@exam.com`
- Password: `password123`
- Click "Student Demo 👨‍🎓" button for quick login

**Admin Demo:**
- Email: `admin@exam.com`
- Password: `password123`
- Click "Admin Demo 👨‍💼" button for quick login

### 6.3 Explore Features

#### As Student:
1. Dashboard - See welcome message
2. Exams - Browse available exams
3. Start Exam - Try an exam (timer will countdown)
4. My Results - View results after exam
5. Leaderboard - See rankings

#### As Admin:
1. Admin Dashboard - Overview
2. Create Exam - Add a new exam with questions
3. Manage Exams - View and edit exams
4. (Questions are added while creating/editing exams)

---

## Step 7: Create Your First Exam (Admin)

1. Register as Admin OR login with demo admin account
2. Go to "Create Exam" (in navbar)
3. Fill exam details:
   - Title: "Mathematics Final"
   - Description: "Final exam for math"
   - Subject: "Math"
   - Duration: 60 minutes
   - Total Marks: 100
   - Passing Marks: 40
4. Click "Next: Add Questions"
5. Add a question:
   - Question: "What is 2 + 2?"
   - Option 1: "3"
   - Option 2: "4" (mark this as correct)
   - Option 3: "5"
   - Option 4: "6"
   - Marks: 1
6. Click "Add Question"
7. Repeat step 5 for 5-10 questions
8. Click "Next: Review"
9. Review and click "Create Exam"

---

## Step 8: Take an Exam (Student)

1. Register as Student OR login with demo student account
2. Go to "Exams" tab
3. Find the exam you created
4. Click "Start Exam →"
5. Answer questions:
   - Select an option for each question
   - Use "Previous" and "Next" buttons to navigate
   - Or click question numbers on the right
6. When done, click "✓ Submit Exam"
7. Redirected to results automatically
8. View your score!

---

## Step 9: Check Results & Leaderboard

**As Student:**
1. Go to "My Results" tab
2. See all your exam results
3. Go to "Leaderboard" to see your ranking

**As Admin:**
- Manage Exams: See analytics for each exam
- View student performance

---

## Troubleshooting

### Issue: Port 5000 or 3000 already in use

**Solution - Change Port:**

For backend, edit `.env`:
```
PORT=5001
```

For frontend, set environment variable before starting:
```bash
# Windows
set PORT=3001 && npm start

# Mac/Linux
PORT=3001 npm start
```

### Issue: MongoDB Connection Error

**Solution:**

1. **Local MongoDB:**
   - Windows: Services > MongoDB Server > Start
   - Mac/Linux: `sudo systemctl start mongodb`

2. **MongoDB Atlas:**
   - Check connection string in `.env`
   - Allow network access in Atlas
   - Check username/password

### Issue: npm install fails

**Solution:**
```bash
# Clear cache
npm cache clean --force

# Delete packages
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: App doesn't open in browser

**Solution:**
Manually go to:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000/api/health`

### Issue: Can't login with demo accounts

**Solution:**
1. Make sure backend is running (Terminal 1)
2. Make sure MongoDB is running
3. Try registering a new account instead

---

## Project Structure Quick View

```
project3/
├── server/              ← TERMINAL 1 (npm start)
│   ├── models/          Database schemas
│   ├── routes/          API endpoints
│   ├── controllers/      Business logic
│   ├── config/          Configuration files
│   └── server.js        Entry point
│
├── client/              ← TERMINAL 2 (npm start)
│   ├── src/
│   │   ├── pages/       All pages (10 files)
│   │   ├── components/  Reusable components
│   │   ├── context/     Auth state management
│   │   └── styles/      Styling
│   └── public/          Static files
│
├── README.md            Full documentation
├── QUICKSTART.md        Fast setup guide
└── FEATURES.md          Complete feature list
```

---

## Success Checklist ✅

- [ ] Node.js installed and verified
- [ ] Backend dependencies installed (`npm install` in server/)
- [ ] Frontend dependencies installed (`npm install` in client/)
- [ ] MongoDB running (local or Atlas)
- [ ] Backend started (`npm start` in server/)
- [ ] Frontend started (`npm start` in client/)
- [ ] App opens at http://localhost:3000
- [ ] Can login with demo account
- [ ] Can create an exam (as admin)
- [ ] Can attempt an exam (as student)
- [ ] Can see results

---

## Keep Running

To keep using the app:

**Terminal 1 (Always running):**
```bash
cd server
npm start
```

**Terminal 2 (Always running):**
```bash
cd client
npm start
```

Both terminals must stay open for the app to work! 📲

---

## Next: Advanced Configuration

See `DEPENDENCIES.md` for all packages and versions.

---

## Support

If you face any issues:
1. Check error message carefully
2. Try restarting both servers
3. Check if ports are available
4. Verify MongoDB is running
5. Check `.env` configuration

---

**Congratulations! You now have a fully functional Online Examination System! 🎉**

Start exploring and customizing it for your needs! 🚀
