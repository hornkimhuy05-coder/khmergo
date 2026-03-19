const hotelService = require('./hotel.service');
const { sendSuccess, sendPaginated } = require('../../core/utils/response');

const getAll = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const { province } = req.query;
    const { data, total } = await hotelService.getAll(page, limit, province);
    sendPaginated(res, data, total, page, limit);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const hotel = await hotelService.getById(parseInt(req.params.id, 10));
    sendSuccess(res, hotel);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const hotel = await hotelService.create(req.body);
    sendSuccess(res, hotel, 'Hotel created', 201);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const hotel = await hotelService.update(parseInt(req.params.id, 10), req.body);
    sendSuccess(res, hotel, 'Hotel updated');
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await hotelService.remove(parseInt(req.params.id, 10));
    sendSuccess(res, null, 'Hotel deleted');
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };
