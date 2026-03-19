const bcrypt = require('bcryptjs');
const authRepository = require('./auth.repository');
const { signToken } = require('../../core/utils/jwt');
const AppError = require('../../core/errors/AppError');

const register = async ({ name, email, password }) => {
  const existing = await authRepository.findByEmail(email);
  if (existing) {
    throw new AppError('Email already in use', 409);
  }
  const hashed = await bcrypt.hash(password, 12);
  const id = await authRepository.createUser({ name, email, password: hashed });
  const user = await authRepository.findById(id);
  const token = signToken({ id: user.id, email: user.email, role: user.role });
  return { token, user };
};

const login = async ({ email, password }) => {
  const user = await authRepository.findByEmail(email);
  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    throw new AppError('Invalid credentials', 401);
  }
  const token = signToken({ id: user.id, email: user.email, role: user.role });
  const { password: _pw, ...safeUser } = user;
  return { token, user: safeUser };
};

const getMe = async (userId) => {
  const user = await authRepository.findById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }
  return user;
};

module.exports = { register, login, getMe };
