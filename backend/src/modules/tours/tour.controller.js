const tourService = require('./tour.service');
const { sendSuccess, sendPaginated } = require('../../core/utils/response');

const getAll = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const { data, total } = await tourService.getAll(page, limit);
    sendPaginated(res, data, total, page, limit);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const tour = await tourService.getById(parseInt(req.params.id, 10));
    sendSuccess(res, tour);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const tour = await tourService.create(req.body);
    sendSuccess(res, tour, 'Tour created', 201);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const tour = await tourService.update(parseInt(req.params.id, 10), req.body);
    sendSuccess(res, tour, 'Tour updated');
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await tourService.remove(parseInt(req.params.id, 10));
    sendSuccess(res, null, 'Tour deleted');
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };
