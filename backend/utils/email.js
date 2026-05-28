const nodemailer = require('nodemailer');

module.exports = async function sendEmail({ to, subject, text }) {
  if (!process.env.SMTP_HOST) {
    console.log('Email stub:', { to, subject, text });
    return;
  }
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  await transporter.sendMail({ from: process.env.SMTP_FROM || 'noreply@example.com', to, subject, text });
};
