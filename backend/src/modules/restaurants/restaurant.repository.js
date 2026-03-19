const pool = require('../../config/database');

const findAll = async ({ offset, limit, province }) => {
  let query = 'SELECT * FROM restaurants WHERE is_active = 1';
  const params = [];
  if (province) {
    query += ' AND province = ?';
    params.push(province);
  }
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);
  const [rows] = await pool.execute(query, params);
  return rows;
};

const countAll = async ({ province }) => {
  let query = 'SELECT COUNT(*) AS total FROM restaurants WHERE is_active = 1';
  const params = [];
  if (province) {
    query += ' AND province = ?';
    params.push(province);
  }
  const [rows] = await pool.execute(query, params);
  return rows[0].total;
};

const findById = async (id) => {
  const [rows] = await pool.execute(
    'SELECT * FROM restaurants WHERE id = ? AND is_active = 1',
    [id]
  );
  return rows[0] || null;
};

const create = async (fields) => {
  const [result] = await pool.execute(
    `INSERT INTO restaurants (name, description, province, address, cuisine_type, price_range, image_url, latitude, longitude, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      fields.name,
      fields.description || null,
      fields.province,
      fields.address || null,
      fields.cuisine_type,
      fields.price_range,
      fields.image_url || null,
      fields.latitude || null,
      fields.longitude || null,
      fields.is_active !== undefined ? fields.is_active : 1,
    ]
  );
  return result.insertId;
};

const ALLOWED_UPDATE_FIELDS = new Set(['name', 'description', 'province', 'address', 'cuisine_type', 'price_range', 'image_url', 'latitude', 'longitude', 'is_active']);

const update = async (id, fields) => {
  const keys = Object.keys(fields).filter((k) => ALLOWED_UPDATE_FIELDS.has(k));
  if (keys.length === 0) return;
  const values = keys.map((k) => fields[k]);
  const set = keys.map((k) => `${k} = ?`).join(', ');
  await pool.execute(`UPDATE restaurants SET ${set} WHERE id = ?`, [...values, id]);
};

const remove = async (id) => {
  await pool.execute('DELETE FROM restaurants WHERE id = ?', [id]);
};

module.exports = { findAll, countAll, findById, create, update, remove };
