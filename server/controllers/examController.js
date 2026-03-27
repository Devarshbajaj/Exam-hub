const Exam = require('../models/Exam');
const Question = require('../models/Question');
const Invitation = require('../models/Invitation');
const User = require('../models/User');

// Create Exam (Admin only)
exports.createExam = async (req, res, next) => {
  try {
    const { title, description, duration, totalMarks, subject, instructions, passingMarks } = req.body;

    if (!title || !description || !duration || !totalMarks || !subject || !passingMarks) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    const exam = new Exam({
      title,
      description,
      duration,
      totalMarks,
      subject,
      instructions,
      passingMarks,
      createdBy: req.user.userId
    });

    await exam.save();

    res.status(201).json({
      message: 'Exam created successfully',
      exam
    });
  } catch (error) {
    next(error);
  }
};

// Get All Exams
exports.getAllExams = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, subject, search } = req.query;
    const skip = (page - 1) * limit;

    let filter = { isActive: true };
    
    if (subject) {
      filter.subject = subject;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const exams = await Exam.find(filter)
      .populate('createdBy', 'name email')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Exam.countDocuments(filter);

    res.status(200).json({
      exams,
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

// Get Single Exam
exports.getExam = async (req, res, next) => {
  try {
    const exam = await Exam.findById(req.params.id).populate('createdBy', 'name email');
    
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    // Check if user is a student and verify invitation (skip in development)
    if (req.user.role === 'student' && process.env.NODE_ENV !== 'development') {
      const user = await User.findById(req.user.userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Check if student is invited to this exam
      const invitation = await Invitation.findOne({
        examId: req.params.id,
        studentEmail: user.email
      });

      if (!invitation) {
        return res.status(403).json({ 
          message: 'You are not invited to this exam',
          isEligible: false
        });
      }

      if (invitation.status === 'rejected') {
        return res.status(403).json({ 
          message: 'You have rejected this exam invitation',
          isEligible: false
        });
      }

      // Update invitation status to accepted
      if (invitation.status === 'pending') {
        invitation.status = 'accepted';
        invitation.acceptedAt = Date.now();
        await invitation.save();
      }
    }

    res.status(200).json({ exam, isEligible: true });
  } catch (error) {
    next(error);
  }
};

// Update Exam (Admin only)
exports.updateExam = async (req, res, next) => {
  try {
    const exam = await Exam.findById(req.params.id);

    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    if (exam.createdBy.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to update this exam' });
    }

    const { title, description, duration, totalMarks, subject, instructions, passingMarks, isActive } = req.body;

    if (title) exam.title = title;
    if (description) exam.description = description;
    if (duration) exam.duration = duration;
    if (totalMarks) exam.totalMarks = totalMarks;
    if (subject) exam.subject = subject;
    if (instructions) exam.instructions = instructions;
    if (passingMarks) exam.passingMarks = passingMarks;
    if (typeof isActive !== 'undefined') exam.isActive = isActive;
    exam.updatedAt = Date.now();

    await exam.save();

    res.status(200).json({
      message: 'Exam updated successfully',
      exam
    });
  } catch (error) {
    next(error);
  }
};

// Delete Exam (Admin only)
exports.deleteExam = async (req, res, next) => {
  try {
    const exam = await Exam.findById(req.params.id);

    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    if (exam.createdBy.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this exam' });
    }

    // Delete all questions for this exam
    await Question.deleteMany({ examId: req.params.id });

    await Exam.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Exam deleted successfully' });
  } catch (error) {
    next(error);
  }
};
