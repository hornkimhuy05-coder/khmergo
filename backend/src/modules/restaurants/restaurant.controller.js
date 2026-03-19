const restaurantService = require('./restaurant.service');
const { sendSuccess, sendPaginated } = require('../../core/utils/response');

const getAll = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const { province } = req.query;
    const { data, total } = await restaurantService.getAll(page, limit, province);
    sendPaginated(res, data, total, page, limit);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const restaurant = await restaurantService.getById(parseInt(req.params.id, 10));
    sendSuccess(res, restaurant);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const restaurant = await restaurantService.create(req.body);
    sendSuccess(res, restaurant, 'Restaurant created', 201);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const restaurant = await restaurantService.update(parseInt(req.params.id, 10), req.body);
    sendSuccess(res, restaurant, 'Restaurant updated');
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await restaurantService.remove(parseInt(req.params.id, 10));
    sendSuccess(res, null, 'Restaurant deleted');
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };
