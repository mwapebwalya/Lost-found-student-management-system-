const pool = require('../config/db');

exports.createClaim = async (req, res) => {
  const { found_item_id, proof_description } = req.body;
  const user_id = req.user?.userId;
  let evidence_image = null;
  if (req.file) evidence_image = `/uploads/${req.file.filename}`;
  try {
    const result = await pool.query(
      'INSERT INTO claims(user_id, found_item_id, proof_description, evidence_image) VALUES($1,$2,$3,$4) RETURNING *',
      [user_id, found_item_id, proof_description, evidence_image]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getClaims = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM claims ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateClaim = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const result = await pool.query('UPDATE claims SET status=$1 WHERE id=$2 RETURNING *', [status, id]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
