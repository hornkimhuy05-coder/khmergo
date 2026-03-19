const pool = require('../../config/database');

const findAll = async (offset, limit) => {
  const [rows] = await pool.execute(
    'SELECT * FROM tours WHERE is_active = 1 ORDER BY created_at DESC LIMIT ? OFFSET ?',
    [limit, offset]
  );
  return rows;
};

const countAll = async () => {
  const [rows] = await pool.execute(
    'SELECT COUNT(*) AS total FROM tours WHERE is_active = 1'
  );
  return rows[0].total;
};

const findById = async (id) => {
  const [rows] = await pool.execute(
    'SELECT * FROM tours WHERE id = ? AND is_active = 1',
    [id]
  );
  return rows[0] || null;
};

const create = async (fields) => {
  const [result] = await pool.execute(
    `INSERT INTO tours (title, description, price, duration_days, max_persons, destination_id, image_url, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      fields.title,
      fields.description || null,
      fields.price,
      fields.duration_days,
      fields.max_persons,
      fields.destination_id,
      fields.image_url || null,
      fields.is_active !== undefined ? fields.is_active : 1,
    ]
  );
  return result.insertId;
};

const ALLOWED_UPDATE_FIELDS = new Set(['title', 'description', 'price', 'duration_days', 'max_persons', 'destination_id', 'image_url', 'is_active']);

const update = async (id, fields) => {
  const keys = Object.keys(fields).filter((k) => ALLOWED_UPDATE_FIELDS.has(k));
  if (keys.length === 0) return;
  const values = keys.map((k) => fields[k]);
  const set = keys.map((k) => `${k} = ?`).join(', ');
  await pool.execute(`UPDATE tours SET ${set} WHERE id = ?`, [...values, id]);
};

const remove = async (id) => {
  await pool.execute('DELETE FROM tours WHERE id = ?', [id]);
};

module.exports = { findAll, countAll, findById, create, update, remove };
