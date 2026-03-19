const restaurantRepository = require('./restaurant.repository');
const AppError = require('../../core/errors/AppError');

const getAll = async (page, limit, province) => {
  const offset = (page - 1) * limit;
  const [data, total] = await Promise.all([
    restaurantRepository.findAll({ offset, limit, province }),
    restaurantRepository.countAll({ province }),
  ]);
  return { data, total };
};

const getById = async (id) => {
  const restaurant = await restaurantRepository.findById(id);
  if (!restaurant) throw new AppError('Restaurant not found', 404);
  return restaurant;
};

const create = async (body) => {
  const id = await restaurantRepository.create(body);
  return restaurantRepository.findById(id);
};

const update = async (id, body) => {
  const restaurant = await restaurantRepository.findById(id);
  if (!restaurant) throw new AppError('Restaurant not found', 404);
  await restaurantRepository.update(id, body);
  return restaurantRepository.findById(id);
};

const remove = async (id) => {
  const restaurant = await restaurantRepository.findById(id);
  if (!restaurant) throw new AppError('Restaurant not found', 404);
  await restaurantRepository.remove(id);
};

module.exports = { getAll, getById, create, update, remove };
