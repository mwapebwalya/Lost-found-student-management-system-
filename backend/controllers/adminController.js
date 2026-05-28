const pool = require('../config/db');

function ensureAdmin(req, res) {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403).json({ message: 'Forbidden' });
    return false;
  }
  return true;
}

exports.getOverview = async (req, res) => {
  if (!ensureAdmin(req, res)) return;
  try {
    const usersRes = await pool.query('SELECT COUNT(*) FROM users');
    const lostRes = await pool.query('SELECT COUNT(*) FROM lost_items');
    const foundRes = await pool.query('SELECT COUNT(*) FROM found_items');
    const claimsRes = await pool.query('SELECT COUNT(*) FROM claims');
    const approvedClaimsRes = await pool.query("SELECT COUNT(*) FROM claims WHERE status='approved'");
    const users = parseInt(usersRes.rows[0].count, 10);
    const lost = parseInt(lostRes.rows[0].count, 10);
    const found = parseInt(foundRes.rows[0].count, 10);
    const claims = parseInt(claimsRes.rows[0].count, 10);
    const approved = parseInt(approvedClaimsRes.rows[0].count, 10);
    const recoveryRate = lost > 0 ? Math.round((approved / lost) * 10000) / 100 : 0; // percentage with 2 decimals
    res.json({ users, lost, found, claims, approvedClaims: approved, recoveryRate });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getCategoryStats = async (req, res) => {
  if (!ensureAdmin(req, res)) return;
  try {
    const lostCat = await pool.query('SELECT category, COUNT(*) AS count FROM lost_items GROUP BY category ORDER BY count DESC');
    const foundCat = await pool.query('SELECT category, COUNT(*) AS count FROM found_items GROUP BY category ORDER BY count DESC');
    res.json({ lost: lostCat.rows, found: foundCat.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMonthlyStats = async (req, res) => {
  if (!ensureAdmin(req, res)) return;
  try {
    const sql = `
      SELECT to_char(month, 'YYYY-MM') AS month,
        COALESCE(l.count,0) AS lost_count,
        COALESCE(f.count,0) AS found_count
      FROM generate_series(
        date_trunc('month', CURRENT_DATE) - INTERVAL '11 months',
        date_trunc('month', CURRENT_DATE),
        INTERVAL '1 month'
      ) AS month
      LEFT JOIN (
        SELECT date_trunc('month', date_lost) AS m, COUNT(*) AS count FROM lost_items GROUP BY 1
      ) l ON date_trunc('month', month) = l.m
      LEFT JOIN (
        SELECT date_trunc('month', date_found) AS m, COUNT(*) AS count FROM found_items GROUP BY 1
      ) f ON date_trunc('month', month) = f.m
      ORDER BY month;
    `;
    const result = await pool.query(sql);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Backwards-compatible route
exports.getStats = exports.getOverview;
