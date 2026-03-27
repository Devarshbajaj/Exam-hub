const express = require('express');
const router = express.Router();
const invitationController = require('../controllers/invitationController');
const { auth } = require('../middleware/auth');

// Admin routes - Send invitations to students
router.post('/send', auth, invitationController.sendInvitations);

// Admin routes - Get all invitations for an exam
router.get('/exam/:examId', auth, invitationController.getExamInvitations);

// Admin routes - Resend invitation
router.post('/resend/:invitationId', auth, invitationController.resendInvitation);

// Student routes - Get my invitations
router.get('/my-invitations', auth, invitationController.getMyInvitations);

// Check if student is invited to exam
router.get('/check/:examId', auth, invitationController.checkInvitation);

module.exports = router;
