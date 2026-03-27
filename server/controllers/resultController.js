const Result = require('../models/Result');
const Question = require('../models/Question');
const Exam = require('../models/Exam');
const User = require('../models/User');
const { sendResultEmail } = require('../config/email');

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

    // Calculate when results will be available
    const resultAvailableAt = new Date(result.resultAvailableAt);
    const currentTime = new Date();
    const timeRemainingMs = resultAvailableAt.getTime() - currentTime.getTime();
    const hoursRemaining = Math.ceil(timeRemainingMs / (1000 * 60 * 60));

    // Send notification email to student
    try {
      const user = await User.findById(userId);
      if (user && user.email) {
        await sendResultEmail(
          user.email,
          user.name,
          exam.title,
          score,
          exam.totalMarks,
          percentage,
          status
        );
      }
    } catch (emailError) {
      console.error('Error sending result email:', emailError);
      // Continue even if email fails, don't throw error
    }

    res.status(201).json({
      message: 'Exam submitted successfully',
      resultPending: true,
      resultAvailableAt: result.resultAvailableAt,
      hoursRemaining: Math.max(0, hoursRemaining),
      details: {
        message: `Your exam has been submitted. Results will be available in approximately ${Math.max(0, hoursRemaining)} hour(s).`,
        submittedAt: result.submittedAt,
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

    // Add result status and availability info
    const processedResults = results.map(result => {
      const currentTime = new Date();
      const resultAvailableAt = result.resultAvailableAt || new Date(result.submittedAt.getTime() + 24 * 60 * 60 * 1000);
      const isResultAvailable = currentTime >= resultAvailableAt;
      let timeRemainingMs, hoursRemaining;
      
      if (!isResultAvailable) {
        timeRemainingMs = resultAvailableAt.getTime() - currentTime.getTime();
        hoursRemaining = Math.ceil(timeRemainingMs / (1000 * 60 * 60));
      }

      return {
        _id: result._id,
        examId: result.examId,
        submittedAt: result.submittedAt,
        isResultAvailable,
        resultAvailableAt: result.resultAvailableAt,
        hoursRemaining: !isResultAvailable ? Math.max(0, hoursRemaining) : 0,
        // Only include scores and answers if result is available
        ...(isResultAvailable && {
          score: result.score,
          totalMarks: result.totalMarks,
          percentage: result.percentage,
          status: result.status,
          answers: result.answers
        })
      };
    });

    res.status(200).json({
      results: processedResults,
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

    // Check if result is available
    const currentTime = new Date();
    const isResultAvailable = currentTime >= result.resultAvailableAt;

    if (!isResultAvailable) {
      const timeRemainingMs = result.resultAvailableAt.getTime() - currentTime.getTime();
      const hoursRemaining = Math.ceil(timeRemainingMs / (1000 * 60 * 60));
      
      return res.status(200).json({
        isResultAvailable: false,
        message: `Results will be available in approximately ${hoursRemaining} hour(s)`,
        resultAvailableAt: result.resultAvailableAt,
        hoursRemaining: Math.max(0, hoursRemaining),
        submittedAt: result.submittedAt
      });
    }

    // Mark result as viewed
    if (!result.resultViewedAt) {
      result.resultViewedAt = new Date();
      await result.save();
    }

    res.status(200).json({ 
      result,
      isResultAvailable: true
    });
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
