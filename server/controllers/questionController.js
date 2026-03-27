const Question = require('../models/Question');
const Exam = require('../models/Exam');

// Add Question to Exam (Admin only)
exports.addQuestion = async (req, res, next) => {
  try {
    const { examId, questionText, options, correctAnswer, marks, explanation } = req.body;

    if (!examId || !questionText || !options || options.length !== 4 || typeof correctAnswer !== 'number' || !marks) {
      return res.status(400).json({ message: 'Invalid question data' });
    }

    // Verify exam exists
    const exam = await Exam.findById(examId);
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    const question = new Question({
      examId,
      questionText,
      options: options.map((text, index) => ({
        text,
        isCorrect: index === correctAnswer
      })),
      correctAnswer,
      marks,
      explanation
    });

    await question.save();

    // Update question count in exam
    exam.questionCount = await Question.countDocuments({ examId });
    await exam.save();

    res.status(201).json({
      message: 'Question added successfully',
      question
    });
  } catch (error) {
    next(error);
  }
};

// Get Questions for Exam (with answer hiding)
exports.getExamQuestions = async (req, res, next) => {
  try {
    const { examId } = req.params;
    const { includeAnswers = false } = req.query;

    let questions = await Question.find({ examId }).lean();

    if (!includeAnswers) {
      // Hide correct answers for students
      questions = questions.map(q => {
        return {
          _id: q._id,
          examId: q.examId,
          questionText: q.questionText,
          options: q.options.map(opt => ({
            text: opt.text
          })),
          marks: q.marks,
          explanation: q.explanation,
          createdAt: q.createdAt
        };
      });
    }

    res.status(200).json({ questions });
  } catch (error) {
    next(error);
  }
};

// Update Question (Admin only)
exports.updateQuestion = async (req, res, next) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const { questionText, options, correctAnswer, marks, explanation } = req.body;

    if (questionText) question.questionText = questionText;
    if (options && options.length === 4) {
      question.options = options.map((text, index) => ({
        text,
        isCorrect: index === (correctAnswer || question.correctAnswer)
      }));
    }
    if (typeof correctAnswer !== 'undefined') question.correctAnswer = correctAnswer;
    if (marks) question.marks = marks;
    if (explanation) question.explanation = explanation;

    await question.save();

    res.status(200).json({
      message: 'Question updated successfully',
      question
    });
  } catch (error) {
    next(error);
  }
};

// Delete Question (Admin only)
exports.deleteQuestion = async (req, res, next) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    await Question.findByIdAndDelete(req.params.id);

    // Update question count in exam
    const exam = await Exam.findById(question.examId);
    exam.questionCount = await Question.countDocuments({ examId: question.examId });
    await exam.save();

    res.status(200).json({ message: 'Question deleted successfully' });
  } catch (error) {
    next(error);
  }
};
