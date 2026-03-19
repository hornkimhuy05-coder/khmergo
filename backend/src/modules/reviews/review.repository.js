const pool = require('../../config/database');

const findByTypeAndRef = async (reviewType, referenceId) => {
  const [rows] = await pool.execute(
    'SELECT r.*, u.name AS user_name FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.review_type = ? AND r.reference_id = ? ORDER BY r.created_at DESC',
    [reviewType, referenceId]
  );
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.execute('SELECT * FROM reviews WHERE id = ?', [id]);
  return rows[0] || null;
};

const findDuplicate = async (userId, reviewType, referenceId) => {
  const [rows] = await pool.execute(
    'SELECT id FROM reviews WHERE user_id = ? AND review_type = ? AND reference_id = ?',
    [userId, reviewType, referenceId]
  );
  return rows[0] || null;
};

const create = async ({ user_id, review_type, reference_id, rating, comment }) => {
  const [result] = await pool.execute(
    'INSERT INTO reviews (user_id, review_type, reference_id, rating, comment) VALUES (?, ?, ?, ?, ?)',
    [user_id, review_type, reference_id, rating, comment || null]
  );
  return result.insertId;
};

const ALLOWED_UPDATE_FIELDS = new Set(['rating', 'comment']);

const update = async (id, fields) => {
  const keys = Object.keys(fields).filter((k) => ALLOWED_UPDATE_FIELDS.has(k));
  if (keys.length === 0) return;
  const values = keys.map((k) => fields[k]);
  const set = keys.map((k) => `${k} = ?`).join(', ');
  await pool.execute(`UPDATE reviews SET ${set} WHERE id = ?`, [...values, id]);
};

const remove = async (id) => {
  await pool.execute('DELETE FROM reviews WHERE id = ?', [id]);
};

module.exports = { findByTypeAndRef, findById, findDuplicate, create, update, remove };
