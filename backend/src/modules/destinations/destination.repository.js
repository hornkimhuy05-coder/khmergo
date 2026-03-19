const pool = require('../../config/database');

const findAll = async ({ offset, limit, category }) => {
  let query = 'SELECT * FROM destinations WHERE is_active = 1';
  const params = [];
  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);
  const [rows] = await pool.execute(query, params);
  return rows;
};

const countAll = async ({ category }) => {
  let query = 'SELECT COUNT(*) AS total FROM destinations WHERE is_active = 1';
  const params = [];
  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }
  const [rows] = await pool.execute(query, params);
  return rows[0].total;
};

const findById = async (id) => {
  const [rows] = await pool.execute(
    `SELECT d.*, ROUND(AVG(r.rating), 1) AS avg_rating
     FROM destinations d
     LEFT JOIN reviews r ON r.review_type = 'destination' AND r.reference_id = d.id
     WHERE d.id = ? AND d.is_active = 1
     GROUP BY d.id`,
    [id]
  );
  return rows[0] || null;
};

const create = async (fields) => {
  const [result] = await pool.execute(
    `INSERT INTO destinations (name, description, province, category, image_url, latitude, longitude, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      fields.name,
      fields.description || null,
      fields.province,
      fields.category,
      fields.image_url || null,
      fields.latitude || null,
      fields.longitude || null,
      fields.is_active !== undefined ? fields.is_active : 1,
    ]
  );
  return result.insertId;
};

const ALLOWED_UPDATE_FIELDS = new Set(['name', 'description', 'province', 'category', 'image_url', 'latitude', 'longitude', 'is_active']);

const update = async (id, fields) => {
  const keys = Object.keys(fields).filter((k) => ALLOWED_UPDATE_FIELDS.has(k));
  if (keys.length === 0) return;
  const values = keys.map((k) => fields[k]);
  const set = keys.map((k) => `${k} = ?`).join(', ');
  await pool.execute(`UPDATE destinations SET ${set} WHERE id = ?`, [...values, id]);
};

const remove = async (id) => {
  await pool.execute('DELETE FROM destinations WHERE id = ?', [id]);
};

module.exports = { findAll, countAll, findById, create, update, remove };
