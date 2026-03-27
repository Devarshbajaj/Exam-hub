const nodemailer = require('nodemailer');

// Create a transporter using Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASSWORD
  }
});

// Function to send exam invitation email
const sendInvitationEmail = async (studentEmail, examTitle, examLink, invitationToken) => {
  try {
    const htmlContent = `
      <h2>You are invited to take an exam!</h2>
      <p>Dear Student,</p>
      <p>You have been invited to participate in the following exam:</p>
      <h3>${examTitle}</h3>
      <p>Click the link below to accept your invitation and take the exam:</p>
      <p><a href="${examLink}?token=${invitationToken}" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">Accept Invitation & Take Exam</a></p>
      <p>If you did not expect this invitation, you can ignore this email.</p>
      <br>
      <p>Best regards,<br>Examination System</p>
    `;

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: studentEmail,
      subject: `Exam Invitation: ${examTitle}`,
      html: htmlContent
    };

    const info = await transporter.sendMail(mailOptions);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error('Failed to send invitation email: ' + error.message);
  }
};

// Function to send result notification email
const sendResultEmail = async (studentEmail, studentName, examTitle, score, totalMarks, percentage, status) => {
  try {
    const htmlContent = `
      <h2>Your Exam Results are Ready!</h2>
      <p>Dear ${studentName},</p>
      <p>Your results for <strong>${examTitle}</strong> are now available.</p>
      <br>
      <div style="background-color: #f9f9f9; padding: 20px; border-radius: 4px;">
        <p><strong>Score:</strong> ${score}/${totalMarks}</p>
        <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
        <p><strong>Status:</strong> <span style="color: ${status === 'pass' ? 'green' : 'red'}">${status.toUpperCase()}</span></p>
      </div>
      <br>
      <p>Log in to your account to view detailed results and explanations.</p>
      <br>
      <p>Best regards,<br>Examination System</p>
    `;

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: studentEmail,
      subject: `Results: ${examTitle}`,
      html: htmlContent
    };

    const info = await transporter.sendMail(mailOptions);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error('Failed to send result email: ' + error.message);
  }
};

module.exports = {
  sendInvitationEmail,
  sendResultEmail,
  transporter
};
