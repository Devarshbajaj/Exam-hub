# Dependencies

## Backend Dependencies

### server/package.json

**Production:**
- express@^4.18.2 - Web framework
- mongoose@^7.0.0 - MongoDB ODM
- bcryptjs@^2.4.3 - Password hashing
- jsonwebtoken@^9.0.0 - JWT auth
- cors@^2.8.5 - CORS middleware
- dotenv@^16.0.3 - Environment variables
- express-validator@^7.0.0 - Input validation

**Development:**
- nodemon@^2.0.20 - Auto-reload

## Frontend Dependencies

### client/package.json

**Production:**
- react@^18.2.0 - UI library
- react-dom@^18.2.0 - React DOM rendering
- react-router-dom@^6.8.0 - Client routing
- axios@^1.3.0 - HTTP client
- react-scripts@5.0.1 - Build and dev tools

## Installation

Make sure you have Node.js v14+ installed.

```bash
# Backend
cd server
npm install

# Frontend
cd client
npm install
```

## Environment Setup

Create `.env` in server folder:

```env
MONGO_URI=mongodb://localhost:27017/exam_system
JWT_SECRET=your_super_secret_key_here
PORT=5000
NODE_ENV=development
```

Change `MONGO_URI` to your MongoDB Atlas URL for cloud deployment.

## Running

```bash
# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend
cd client
npm start
```

That's it! 🎉
