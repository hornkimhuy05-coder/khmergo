const tourRepository = require('./tour.repository');
const AppError = require('../../core/errors/AppError');

const getAll = async (page, limit) => {
  const offset = (page - 1) * limit;
  const [data, total] = await Promise.all([
    tourRepository.findAll(offset, limit),
    tourRepository.countAll(),
  ]);
  return { data, total };
};

const getById = async (id) => {
  const tour = await tourRepository.findById(id);
  if (!tour) throw new AppError('Tour not found', 404);
  return tour;
};

const create = async (body) => {
  const id = await tourRepository.create(body);
  return tourRepository.findById(id);
};

const update = async (id, body) => {
  const tour = await tourRepository.findById(id);
  if (!tour) throw new AppError('Tour not found', 404);
  await tourRepository.update(id, body);
  return tourRepository.findById(id);
};

const remove = async (id) => {
  const tour = await tourRepository.findById(id);
  if (!tour) throw new AppError('Tour not found', 404);
  await tourRepository.remove(id);
};

module.exports = { getAll, getById, create, update, remove };
