const express = require('express');
const {
  addQuestion,
  getExamQuestions,
  updateQuestion,
  deleteQuestion
} = require('../controllers/questionController');
const { adminAuth, auth } = require('../middleware/auth');

const router = express.Router();

router.post('/', adminAuth, addQuestion);
router.get('/exam/:examId', auth, getExamQuestions);
router.put('/:id', adminAuth, updateQuestion);
router.delete('/:id', adminAuth, deleteQuestion);

module.exports = router;
