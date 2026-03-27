const express = require('express');
const {
  createExam,
  getAllExams,
  getExam,
  updateExam,
  deleteExam
} = require('../controllers/examController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/', adminAuth, createExam);
router.get('/', getAllExams);
router.get('/:id', auth, getExam);
router.put('/:id', adminAuth, updateExam);
router.delete('/:id', adminAuth, deleteExam);

module.exports = router;
