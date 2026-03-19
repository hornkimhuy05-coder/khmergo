const destinationService = require('./destination.service');
const { sendSuccess, sendPaginated } = require('../../core/utils/response');

const getAll = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const { category } = req.query;
    const { data, total } = await destinationService.getAll(page, limit, category);
    sendPaginated(res, data, total, page, limit);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const dest = await destinationService.getById(parseInt(req.params.id, 10));
    sendSuccess(res, dest);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const dest = await destinationService.create(req.body);
    sendSuccess(res, dest, 'Destination created', 201);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const dest = await destinationService.update(parseInt(req.params.id, 10), req.body);
    sendSuccess(res, dest, 'Destination updated');
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await destinationService.remove(parseInt(req.params.id, 10));
    sendSuccess(res, null, 'Destination deleted');
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };
