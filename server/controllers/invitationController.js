const Invitation = require('../models/Invitation');
const User = require('../models/User');
const Exam = require('../models/Exam');
const { sendInvitationEmail } = require('../config/email');
const crypto = require('crypto');

// Send invitations to students for an exam
exports.sendInvitations = async (req, res, next) => {
  try {
    const { examId, studentEmails } = req.body;
    const adminId = req.user.userId;

    // Verify exam exists and admin created it
    const exam = await Exam.findById(examId);
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    if (exam.createdBy.toString() !== adminId) {
      return res.status(403).json({ message: 'Only the exam creator can send invitations' });
    }

    if (!studentEmails || !Array.isArray(studentEmails) || studentEmails.length === 0) {
      return res.status(400).json({ message: 'Student email list is required' });
    }

    const results = [];
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const examLink = `${frontendUrl}/exam/${examId}`;

    for (const email of studentEmails) {
      try {
        // Check if user exists
        const user = await User.findOne({ email: email.toLowerCase() });
        
        // Check if invitation already exists
        const existingInvitation = await Invitation.findOne({
          examId,
          studentEmail: email.toLowerCase()
        });

        if (existingInvitation) {
          results.push({
            email,
            success: false,
            message: 'Invitation already sent to this student'
          });
          continue;
        }

        // Generate invitation token
        const invitationToken = crypto.randomBytes(32).toString('hex');

        // Create invitation
        const invitation = new Invitation({
          examId,
          studentEmail: email.toLowerCase(),
          studentId: user ? user._id : null,
          invitedBy: adminId,
          invitationToken
        });

        await invitation.save();

        // Send email
        try {
          await sendInvitationEmail(email, exam.title, examLink, invitationToken);
          results.push({
            email,
            success: true,
            message: 'Invitation sent successfully'
          });
        } catch (emailError) {
          // Invitation created but email failed
          results.push({
            email,
            success: false,
            message: 'Invitation created but email failed: ' + emailError.message
          });
        }
      } catch (error) {
        results.push({
          email,
          success: false,
          message: error.message
        });
      }
    }

    const successCount = results.filter(r => r.success).length;
    res.status(200).json({
      message: `${successCount} invitation(s) sent successfully`,
      totalAttempted: studentEmails.length,
      results
    });
  } catch (error) {
    next(error);
  }
};

// Check if student is invited to exam
exports.checkInvitation = async (req, res, next) => {
  try {
    const { examId } = req.params;
    const userId = req.user.userId;

    // Get user email
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check invitation
    const invitation = await Invitation.findOne({
      examId,
      studentEmail: user.email
    });

    if (!invitation) {
      return res.status(403).json({
        isEligible: false,
        message: 'You are not invited to this exam'
      });
    }

    if (invitation.status === 'rejected') {
      return res.status(403).json({
        isEligible: false,
        message: 'You have rejected this exam invitation'
      });
    }

    res.status(200).json({
      isEligible: true,
      message: 'You are eligible to take this exam',
      invitationId: invitation._id,
      invitationStatus: invitation.status
    });
  } catch (error) {
    next(error);
  }
};

// Get all invitations for an exam (Admin only)
exports.getExamInvitations = async (req, res, next) => {
  try {
    const { examId } = req.params;
    const adminId = req.user.userId;

    // Verify exam exists and admin created it
    const exam = await Exam.findById(examId);
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    if (exam.createdBy.toString() !== adminId) {
      return res.status(403).json({ message: 'Only the exam creator can view invitations' });
    }

    const invitations = await Invitation.find({ examId })
      .populate('studentId', 'name email')
      .sort({ invitedAt: -1 });

    const stats = {
      total: invitations.length,
      pending: invitations.filter(i => i.status === 'pending').length,
      accepted: invitations.filter(i => i.status === 'accepted').length,
      rejected: invitations.filter(i => i.status === 'rejected').length
    };

    res.status(200).json({
      invitations,
      stats
    });
  } catch (error) {
    next(error);
  }
};

// Get student's invitations
exports.getMyInvitations = async (req, res, next) => {
  try {
    const userId = req.user.userId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const invitations = await Invitation.find({
      studentEmail: user.email
    })
      .populate('examId', 'title subject description')
      .populate('invitedBy', 'name')
      .sort({ invitedAt: -1 });

    res.status(200).json({ invitations });
  } catch (error) {
    next(error);
  }
};

// Resend invitation email
exports.resendInvitation = async (req, res, next) => {
  try {
    const { invitationId } = req.params;
    const adminId = req.user.userId;

    const invitation = await Invitation.findById(invitationId).populate('examId');
    if (!invitation) {
      return res.status(404).json({ message: 'Invitation not found' });
    }

    const exam = await Exam.findById(invitation.examId);
    if (exam.createdBy.toString() !== adminId) {
      return res.status(403).json({ message: 'Only the exam creator can resend invitations' });
    }

    // Send email
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const examLink = `${frontendUrl}/exam/${invitation.examId}`;

    await sendInvitationEmail(
      invitation.studentEmail,
      exam.title,
      examLink,
      invitation.invitationToken
    );

    res.status(200).json({ message: 'Invitation resent successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = exports;
