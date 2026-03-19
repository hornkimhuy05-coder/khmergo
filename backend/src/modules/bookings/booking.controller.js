const bookingService = require('./booking.service');
const { sendSuccess, sendPaginated } = require('../../core/utils/response');

const getMyBookings = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const { data, total } = await bookingService.getMyBookings(req.user.id, page, limit);
    sendPaginated(res, data, total, page, limit);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const booking = await bookingService.getById(
      parseInt(req.params.id, 10),
      req.user.id,
      req.user.role
    );
    sendSuccess(res, booking);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const booking = await bookingService.create(req.body, req.user.id);
    sendSuccess(res, booking, 'Booking created', 201);
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const booking = await bookingService.updateStatus(
      parseInt(req.params.id, 10),
      req.body.status
    );
    sendSuccess(res, booking, 'Booking status updated');
  } catch (err) {
    next(err);
  }
};

const cancel = async (req, res, next) => {
  try {
    await bookingService.cancel(parseInt(req.params.id, 10), req.user.id);
    sendSuccess(res, null, 'Booking cancelled');
  } catch (err) {
    next(err);
  }
};

module.exports = { getMyBookings, getById, create, updateStatus, cancel };
