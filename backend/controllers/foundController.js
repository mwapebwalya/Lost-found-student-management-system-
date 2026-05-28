const pool = require('../config/db');

exports.createFound = async (req, res) => {
  const { item_name, category, description, location_found, date_found } = req.body;
  const user_id = req.user?.userId || null;
  let image_url = null;
  if (req.file) image_url = `/uploads/${req.file.filename}`;
  try {
    const result = await pool.query(
      'INSERT INTO found_items(user_id, item_name, category, description, location_found, date_found, image_url) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *',
      [user_id, item_name, category, description, location_found, date_found, image_url]
    );
    const created = result.rows[0];
    // Notify admins about new found item
    try {
      await pool.query(
        "INSERT INTO notifications(user_id, type, message, metadata) SELECT id, 'found_created', $1, $2 FROM users WHERE role='admin'",
        [`New found item: ${item_name}`, JSON.stringify({ itemId: created.id, item_name })]
      );
    } catch (e) {
      console.error('Notification (admin) creation failed', e);
    }

    // Notify users who reported similar lost items (simple name match)
    try {
      const matches = await pool.query('SELECT DISTINCT user_id FROM lost_items WHERE item_name ILIKE $1', [`%${item_name}%`]);
      for (const r of matches.rows) {
        if (!r.user_id) continue;
        await pool.query('INSERT INTO notifications(user_id, type, message, metadata) VALUES($1,$2,$3,$4)', [
          r.user_id,
          'possible_match_found',
          `A new found item matching "${item_name}" was uploaded.`,
          JSON.stringify({ itemId: created.id, item_name })
        ]);
      }
    } catch (e) {
      console.error('Notification (matches) creation failed', e);
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getFoundItems = async (req, res) => {
  try {
    const { item_name, category, location, status, date_from, date_to } = req.query;
    let base = 'SELECT * FROM found_items WHERE 1=1';
    const params = [];
    if (item_name) {
      params.push(`%${item_name}%`);
      base += ` AND item_name ILIKE $${params.length}`;
    }
    if (category) {
      params.push(category);
      base += ` AND category=$${params.length}`;
    }
    if (location) {
      params.push(`%${location}%`);
      base += ` AND location_found ILIKE $${params.length}`;
    }
    if (status) {
      params.push(status);
      base += ` AND status=$${params.length}`;
    }
    if (date_from) {
      params.push(date_from);
      base += ` AND date_found >= $${params.length}`;
    }
    if (date_to) {
      params.push(date_to);
      base += ` AND date_found <= $${params.length}`;
    }
    base += ' ORDER BY created_at DESC';
    const result = await pool.query(base, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getFoundItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM found_items WHERE id=$1', [id]);
    if (!result.rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateFoundItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { item_name, category, description, location_found, date_found, status } = req.body;
    const userId = req.user?.userId;

    const existing = await pool.query('SELECT * FROM found_items WHERE id=$1', [id]);
    if (!existing.rows.length) return res.status(404).json({ message: 'Not found' });
    const item = existing.rows[0];
    if (req.user.role !== 'admin' && item.user_id !== userId) return res.status(403).json({ message: 'Forbidden' });

    let image_url = item.image_url;
    if (req.file) image_url = `/uploads/${req.file.filename}`;

    const fields = [];
    const params = [];
    if (item_name) { params.push(item_name); fields.push(`item_name=$${params.length}`); }
    if (category) { params.push(category); fields.push(`category=$${params.length}`); }
    if (description) { params.push(description); fields.push(`description=$${params.length}`); }
    if (location_found) { params.push(location_found); fields.push(`location_found=$${params.length}`); }
    if (date_found) { params.push(date_found); fields.push(`date_found=$${params.length}`); }
    if (status) { params.push(status); fields.push(`status=$${params.length}`); }
    if (image_url) { params.push(image_url); fields.push(`image_url=$${params.length}`); }

    if (!fields.length) return res.status(400).json({ message: 'No fields to update' });

    const sql = `UPDATE found_items SET ${fields.join(', ')} WHERE id=$${params.length + 1} RETURNING *`;
    params.push(id);
    const result = await pool.query(sql, params);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteFoundItem = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM found_items WHERE id=$1', [id]);
    if (!result.rows.length) return res.status(404).json({ message: 'Not found' });
    const item = result.rows[0];
    const userId = req.user?.userId;
    if (req.user.role !== 'admin' && item.user_id !== userId) return res.status(403).json({ message: 'Forbidden' });
    await pool.query('DELETE FROM found_items WHERE id=$1', [id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
