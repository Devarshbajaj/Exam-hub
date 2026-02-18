const Result = require('../models/Result');
const Question = require('../models/Question');
const Exam = require('../models/Exam');
const User = require('../models/User');

// Submit Exam and Calculate Result
exports.submitExam = async (req, res, next) => {
  try {
    const { examId, answers, timeSpent } = req.body;
    const userId = req.user.userId;

    // Get exam details
    const exam = await Exam.findById(examId);
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    // Get all questions for the exam
    const questions = await Question.find({ examId });

    // Calculate score
    let score = 0;
    const processedAnswers = [];

    questions.forEach((question, index) => {
      const userAnswer = answers.find(a => a.questionId === question._id.toString());
      const selectedOption = userAnswer ? userAnswer.selectedOption : -1;
      const isCorrect = selectedOption === question.correctAnswer;
      const marksObtained = isCorrect ? question.marks : 0;

      score += marksObtained;

      processedAnswers.push({
        questionId: question._id,
        selectedOption,
        isCorrect,
        marksObtained
      });
    });

    // Calculate percentage and status
    const percentage = (score / exam.totalMarks) * 100;
    const status = percentage >= exam.passingMarks ? 'pass' : 'fail';

    // Create result
    const result = new Result({
      userId,
      examId,
      score,
      totalMarks: exam.totalMarks,
      percentage: Math.round(percentage * 100) / 100,
      status,
      answers: processedAnswers,
      timeSpent
    });

    await result.save();

    res.status(201).json({
      message: 'Exam submitted successfully',
      result: {
        score,
        totalMarks: exam.totalMarks,
        percentage: result.percentage,
        status,
        attempts: await Result.countDocuments({ userId, examId })
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get User Results
exports.getUserResults = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
    const userId = req.user.userId;

    const results = await Result.find({ userId })
      .populate('examId', 'title subject')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ submittedAt: -1 });

    const total = await Result.countDocuments({ userId });

    res.status(200).json({
      results,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get Result Details
exports.getResultDetails = async (req, res, next) => {
  try {
    const result = await Result.findById(req.params.id)
      .populate('userId', 'name email')
      .populate('examId', 'title totalMarks')
      .populate('answers.questionId');

    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }

    // Check authorization
    if (result.userId._id.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this result' });
    }

    res.status(200).json({ result });
  } catch (error) {
    next(error);
  }
};

// Get Exam Analytics (Admin only)
exports.getExamAnalytics = async (req, res, next) => {
  try {
    const { examId } = req.params;

    const exam = await Exam.findById(examId);
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    const results = await Result.find({ examId }).populate('userId');

    const totalAttempts = results.length;
    const passedCount = results.filter(r => r.status === 'pass').length;
    const failedCount = results.filter(r => r.status === 'fail').length;
    const averageScore = totalAttempts > 0 ? results.reduce((sum, r) => sum + r.score, 0) / totalAttempts : 0;
    const averagePercentage = totalAttempts > 0 ? results.reduce((sum, r) => sum + r.percentage, 0) / totalAttempts : 0;

    // Top performers
    const topPerformers = results
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map(r => ({
        name: r.userId.name,
        score: r.score,
        percentage: r.percentage
      }));

    res.status(200).json({
      exam: {
        title: exam.title,
        totalMarks: exam.totalMarks
      },
      analytics: {
        totalAttempts,
        passedCount,
        failedCount,
        passPercentage: totalAttempts > 0 ? (passedCount / totalAttempts) * 100 : 0,
        averageScore: Math.round(averageScore * 100) / 100,
        averagePercentage: Math.round(averagePercentage * 100) / 100,
        topPerformers
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get Leaderboard
exports.getLeaderboard = async (req, res, next) => {
  try {
    const { examId, limit = 10 } = req.query;

    let filter = {};
    if (examId) {
      filter.examId = examId;
    }

    const results = await Result.find(filter)
      .populate('userId', 'name email')
      .populate('examId', 'title')
      .sort({ score: -1, 'percentage': -1 })
      .limit(parseInt(limit));

    const leaderboard = results.map((result, index) => ({
      rank: index + 1,
      name: result.userId.name,
      score: result.score,
      percentage: result.percentage,
      exam: result.examId.title,
      submittedAt: result.submittedAt
    }));

    res.status(200).json({ leaderboard });
  } catch (error) {
    next(error);
  }
};
