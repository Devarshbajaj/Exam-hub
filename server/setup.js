const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Connect to MongoDB with better timeout handling
mongoose.connect('mongodb://127.0.0.1:27017/exam_system', {
  serverSelectionTimeoutMS: 20000,
  connectTimeoutMS: 20000,
  socketTimeoutMS: 20000
});

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['admin', 'student'], default: 'student' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

async function createDemoAccounts() {
  try {
    console.log('🔄 Creating demo accounts...');
    
    // Check if accounts exist
    const studentExists = await User.findOne({ email: 'student@exam.com' });
    const adminExists = await User.findOne({ email: 'admin@exam.com' });

    if (studentExists) {
      console.log('✅ Student account already exists');
    } else {
      const hashedPassword = await bcrypt.hash('password123', 10);
      await User.create({
        name: 'Demo Student',
        email: 'student@exam.com',
        password: hashedPassword,
        role: 'student'
      });
      console.log('✅ Student account created: student@exam.com');
    }

    if (adminExists) {
      console.log('✅ Admin account already exists');
    } else {
      const hashedPassword = await bcrypt.hash('password123', 10);
      await User.create({
        name: 'Demo Admin',
        email: 'admin@exam.com',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('✅ Admin account created: admin@exam.com');
    }

    console.log('\n✨ Demo accounts are ready!');
    console.log('📧 Student: student@exam.com / password123');
    console.log('👨‍💼 Admin: admin@exam.com / password123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

createDemoAccounts();
