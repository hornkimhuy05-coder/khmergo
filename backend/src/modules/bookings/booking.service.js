const bookingRepository = require('./booking.repository');
const AppError = require('../../core/errors/AppError');

const getMyBookings = async (userId, page, limit) => {
  const offset = (page - 1) * limit;
  const [data, total] = await Promise.all([
    bookingRepository.findByUser(userId, offset, limit),
    bookingRepository.countByUser(userId),
  ]);
  return { data, total };
};

const getById = async (id, userId, role) => {
  const booking = await bookingRepository.findById(id);
  if (!booking) throw new AppError('Booking not found', 404);
  if (role !== 'admin' && booking.user_id !== userId) {
    throw new AppError('Access denied', 403);
  }
  return booking;
};

const create = async (body, userId) => {
  const id = await bookingRepository.create({ ...body, user_id: userId });
  return bookingRepository.findById(id);
};

const updateStatus = async (id, status) => {
  const booking = await bookingRepository.findById(id);
  if (!booking) throw new AppError('Booking not found', 404);
  await bookingRepository.updateStatus(id, status);
  return bookingRepository.findById(id);
};

const cancel = async (id, userId) => {
  const booking = await bookingRepository.findById(id);
  if (!booking) throw new AppError('Booking not found', 404);
  if (booking.user_id !== userId) throw new AppError('Access denied', 403);
  if (booking.status !== 'pending') {
    throw new AppError('Only pending bookings can be cancelled', 400);
  }
  await bookingRepository.remove(id);
};

module.exports = { getMyBookings, getById, create, updateStatus, cancel };
