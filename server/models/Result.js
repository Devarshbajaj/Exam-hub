const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  examId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exam',
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0
  },
  totalMarks: {
    type: Number,
    required: true
  },
  percentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  status: {
    type: String,
    enum: ['pass', 'fail'],
    required: true
  },
  answers: [{
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question'
    },
    selectedOption: {
      type: Number,
      default: -1
    },
    isCorrect: {
      type: Boolean,
      default: false
    },
    marksObtained: {
      type: Number,
      default: 0
    }
  }],
  timeSpent: {
    type: Number,
    default: 0
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  resultAvailableAt: {
    type: Date
  },
  resultViewedAt: {
    type: Date
  }
});

// Set resultAvailableAt to 24 hours after submission
resultSchema.pre('save', function(next) {
  if (this.isNew && !this.resultAvailableAt) {
    const twentyFourHoursLater = new Date(this.submittedAt);
    twentyFourHoursLater.setHours(twentyFourHoursLater.getHours() + 24);
    this.resultAvailableAt = twentyFourHoursLater;
  }
  next();
});

module.exports = mongoose.model('Result', resultSchema);
