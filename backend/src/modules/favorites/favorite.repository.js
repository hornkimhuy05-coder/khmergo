const pool = require('../../config/database');

const findByUser = async (userId) => {
  const [rows] = await pool.execute(
    'SELECT * FROM favorites WHERE user_id = ? ORDER BY created_at DESC',
    [userId]
  );
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.execute('SELECT * FROM favorites WHERE id = ?', [id]);
  return rows[0] || null;
};

const findDuplicate = async (userId, favoriteType, referenceId) => {
  const [rows] = await pool.execute(
    'SELECT id FROM favorites WHERE user_id = ? AND favorite_type = ? AND reference_id = ?',
    [userId, favoriteType, referenceId]
  );
  return rows[0] || null;
};

const create = async ({ user_id, favorite_type, reference_id }) => {
  const [result] = await pool.execute(
    'INSERT INTO favorites (user_id, favorite_type, reference_id) VALUES (?, ?, ?)',
    [user_id, favorite_type, reference_id]
  );
  return result.insertId;
};

const remove = async (id) => {
  await pool.execute('DELETE FROM favorites WHERE id = ?', [id]);
};

module.exports = { findByUser, findById, findDuplicate, create, remove };
