const pool = require('../../config/database');

const findByUser = async (userId, offset, limit) => {
  const [rows] = await pool.execute(
    'SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?',
    [userId, limit, offset]
  );
  return rows;
};

const countByUser = async (userId) => {
  const [rows] = await pool.execute(
    'SELECT COUNT(*) AS total FROM bookings WHERE user_id = ?',
    [userId]
  );
  return rows[0].total;
};

const findById = async (id) => {
  const [rows] = await pool.execute('SELECT * FROM bookings WHERE id = ?', [id]);
  return rows[0] || null;
};

const create = async (fields) => {
  const [result] = await pool.execute(
    `INSERT INTO bookings (user_id, booking_type, reference_id, check_in, check_out, persons, total_price, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`,
    [
      fields.user_id,
      fields.booking_type,
      fields.reference_id,
      fields.check_in,
      fields.check_out,
      fields.persons,
      fields.total_price,
    ]
  );
  return result.insertId;
};

const updateStatus = async (id, status) => {
  await pool.execute('UPDATE bookings SET status = ? WHERE id = ?', [status, id]);
};

const remove = async (id) => {
  await pool.execute('DELETE FROM bookings WHERE id = ?', [id]);
};

module.exports = { findByUser, countByUser, findById, create, updateStatus, remove };
