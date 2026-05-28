const pool = require('../config/db');
const QRCode = require('qrcode');
const sendEmail = require('../utils/email');

exports.generateQRCode = async (req, res) => {
  try {
    const { id } = req.params;
    const url = `${process.env.SERVER_URL || 'http://localhost:5000'}/claims/verify/${id}`;
    const dataUrl = await QRCode.toDataURL(url);
    res.json({ qrcode: dataUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.notifyMatch = async (req, res) => {
  try {
    const { to, subject, text } = req.body;
    await sendEmail({ to, subject, text });
    res.json({ message: 'Notification sent (or logged)' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
