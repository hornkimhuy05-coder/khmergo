const destinationRepository = require('./destination.repository');
const AppError = require('../../core/errors/AppError');

const getAll = async (page, limit, category) => {
  const offset = (page - 1) * limit;
  const [data, total] = await Promise.all([
    destinationRepository.findAll({ offset, limit, category }),
    destinationRepository.countAll({ category }),
  ]);
  return { data, total };
};

const getById = async (id) => {
  const dest = await destinationRepository.findById(id);
  if (!dest) throw new AppError('Destination not found', 404);
  return dest;
};

const create = async (body) => {
  const id = await destinationRepository.create(body);
  return destinationRepository.findById(id);
};

const update = async (id, body) => {
  const dest = await destinationRepository.findById(id);
  if (!dest) throw new AppError('Destination not found', 404);
  await destinationRepository.update(id, body);
  return destinationRepository.findById(id);
};

const remove = async (id) => {
  const dest = await destinationRepository.findById(id);
  if (!dest) throw new AppError('Destination not found', 404);
  await destinationRepository.remove(id);
};

module.exports = { getAll, getById, create, update, remove };
