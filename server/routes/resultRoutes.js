const express = require('express');
const {
  submitExam,
  getUserResults,
  getResultDetails,
  getExamAnalytics,
  getLeaderboard
} = require('../controllers/resultController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/submit', auth, submitExam);
router.get('/my-results', auth, getUserResults);
router.get('/details/:id', auth, getResultDetails);
router.get('/exam/:examId/analytics', adminAuth, getExamAnalytics);
router.get('/leaderboard', getLeaderboard);

module.exports = router;
