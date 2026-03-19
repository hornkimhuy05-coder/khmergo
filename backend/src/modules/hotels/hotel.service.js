const hotelRepository = require('./hotel.repository');
const AppError = require('../../core/errors/AppError');

const getAll = async (page, limit, province) => {
  const offset = (page - 1) * limit;
  const [data, total] = await Promise.all([
    hotelRepository.findAll({ offset, limit, province }),
    hotelRepository.countAll({ province }),
  ]);
  return { data, total };
};

const getById = async (id) => {
  const hotel = await hotelRepository.findById(id);
  if (!hotel) throw new AppError('Hotel not found', 404);
  return hotel;
};

const create = async (body) => {
  const id = await hotelRepository.create(body);
  return hotelRepository.findById(id);
};

const update = async (id, body) => {
  const hotel = await hotelRepository.findById(id);
  if (!hotel) throw new AppError('Hotel not found', 404);
  await hotelRepository.update(id, body);
  return hotelRepository.findById(id);
};

const remove = async (id) => {
  const hotel = await hotelRepository.findById(id);
  if (!hotel) throw new AppError('Hotel not found', 404);
  await hotelRepository.remove(id);
};

module.exports = { getAll, getById, create, update, remove };
