require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/authRoutes');
const examRoutes = require('./routes/examRoutes');
const questionRoutes = require('./routes/questionRoutes');
const resultRoutes = require('./routes/resultRoutes');
const invitationRoutes = require('./routes/invitationRoutes');

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({ 
    message: 'Online Examination System API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      setup: '/api/setup',
      auth: '/api/auth',
      exams: '/api/exams',
      questions: '/api/questions',
      results: '/api/results',
      invitations: '/api/invitations'
    }
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/results', resultRoutes);
app.use('/api/invitations', invitationRoutes);

// Setup endpoint - create demo accounts
app.get('/api/setup', async (req, res) => {
  try {
    const User = require('./models/User');
    const bcrypt = require('bcryptjs');

    // Check if accounts exist
    const studentExists = await User.findOne({ email: 'student@exam.com' });
    const adminExists = await User.findOne({ email: 'admin@exam.com' });

    if (studentExists && adminExists) {
      return res.status(200).json({ 
        message: 'Demo accounts already exist',
        accounts: {
          student: 'student@exam.com / password123',
          admin: 'admin@exam.com / password123'
        }
      });
    }

    // Create student account
    if (!studentExists) {
      const hashedPassword = await bcrypt.hash('password123', 10);
      await User.create({
        name: 'Demo Student',
        email: 'student@exam.com',
        password: hashedPassword,
        role: 'student'
      });
    }

    // Create admin account
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('password123', 10);
      await User.create({
        name: 'Demo Admin',
        email: 'admin@exam.com',
        password: hashedPassword,
        role: 'admin'
      });
    }

    res.status(200).json({ 
      message: 'Demo accounts created successfully',
      accounts: {
        student: 'student@exam.com / password123',
        admin: 'admin@exam.com / password123'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  
  // Auto-open browser
  try {
    const open = await import('open');
    const url = `http://localhost:${PORT}`;
    await open.default(url);
  } catch (error) {
    console.log(`Please open your browser and navigate to: http://localhost:${PORT}`);
  }
});
