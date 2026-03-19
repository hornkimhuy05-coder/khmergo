const pool = require('../../config/database');

const findAll = async (offset, limit) => {
  const [rows] = await pool.execute(
    'SELECT id, name, email, role, created_at FROM users WHERE deleted_at IS NULL LIMIT ? OFFSET ?',
    [limit, offset]
  );
  return rows;
};

const countAll = async () => {
  const [rows] = await pool.execute(
    'SELECT COUNT(*) AS total FROM users WHERE deleted_at IS NULL'
  );
  return rows[0].total;
};

const findById = async (id) => {
  const [rows] = await pool.execute(
    'SELECT id, name, email, role, created_at FROM users WHERE id = ? AND deleted_at IS NULL',
    [id]
  );
  return rows[0] || null;
};

const ALLOWED_UPDATE_FIELDS = new Set(['name', 'email', 'password']);

const update = async (id, fields) => {
  const keys = Object.keys(fields).filter((k) => ALLOWED_UPDATE_FIELDS.has(k));
  if (keys.length === 0) return;
  const values = keys.map((k) => fields[k]);
  const set = keys.map((k) => `${k} = ?`).join(', ');
  await pool.execute(`UPDATE users SET ${set} WHERE id = ?`, [...values, id]);
};

const softDelete = async (id) => {
  await pool.execute(
    'UPDATE users SET deleted_at = NOW(), is_active = 0 WHERE id = ?',
    [id]
  );
};

module.exports = { findAll, countAll, findById, update, softDelete };
