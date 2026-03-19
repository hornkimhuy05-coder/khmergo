const bcrypt = require('bcryptjs');
const userRepository = require('./user.repository');
const AppError = require('../../core/errors/AppError');

const getAllUsers = async (page, limit) => {
  const offset = (page - 1) * limit;
  const [data, total] = await Promise.all([
    userRepository.findAll(offset, limit),
    userRepository.countAll(),
  ]);
  return { data, total };
};

const getUserById = async (id) => {
  const user = await userRepository.findById(id);
  if (!user) throw new AppError('User not found', 404);
  return user;
};

const updateUser = async (id, body) => {
  const user = await userRepository.findById(id);
  if (!user) throw new AppError('User not found', 404);

  const fields = {};
  if (body.name) fields.name = body.name;
  if (body.email) fields.email = body.email;
  if (body.password) fields.password = await bcrypt.hash(body.password, 12);

  if (Object.keys(fields).length === 0) throw new AppError('Nothing to update', 400);
  await userRepository.update(id, fields);
  return userRepository.findById(id);
};

const deleteUser = async (id) => {
  const user = await userRepository.findById(id);
  if (!user) throw new AppError('User not found', 404);
  await userRepository.softDelete(id);
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };
