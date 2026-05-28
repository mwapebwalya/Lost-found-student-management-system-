const bcrypt = require('bcryptjs');
const pool = require('../config/db');

exports.getProfile = async (req, res) => {
  try {
    const userId = req.user?.userId;
    const result = await pool.query('SELECT id, fullname, email, role, student_id, created_at FROM users WHERE id=$1', [userId]);
    if (!result.rows.length) return res.status(404).json({ message: 'User not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { fullname, student_id, email, currentPassword, newPassword } = req.body;
    if (!student_id) return res.status(400).json({ message: 'student_id is required' });

    // If changing password, verify current password
    if (newPassword) {
      const u = await pool.query('SELECT password FROM users WHERE id=$1', [userId]);
      if (!u.rows.length) return res.status(404).json({ message: 'User not found' });
      const match = await bcrypt.compare(currentPassword || '', u.rows[0].password);
      if (!match) return res.status(400).json({ message: 'Current password incorrect' });
      const hashed = await bcrypt.hash(newPassword, 10);
      await pool.query('UPDATE users SET fullname=$1, student_id=$2, email=$3, password=$4 WHERE id=$5', [fullname, student_id, email, hashed, userId]);
    } else {
      await pool.query('UPDATE users SET fullname=$1, student_id=$2, email=$3 WHERE id=$4', [fullname, student_id, email, userId]);
    }
    const resu = await pool.query('SELECT id, fullname, email, role, student_id FROM users WHERE id=$1', [userId]);
    res.json(resu.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
