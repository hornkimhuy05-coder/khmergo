const userService = require('./user.service');
const { sendSuccess, sendPaginated } = require('../../core/utils/response');
const AppError = require('../../core/errors/AppError');

const getAllUsers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const { data, total } = await userService.getAllUsers(page, limit);
    sendPaginated(res, data, total, page, limit);
  } catch (err) {
    next(err);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (req.user.role !== 'admin' && req.user.id !== id) {
      return next(new AppError('Access denied', 403));
    }
    const user = await userService.getUserById(id);
    sendSuccess(res, user);
  } catch (err) {
    next(err);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (req.user.role !== 'admin' && req.user.id !== id) {
      return next(new AppError('Access denied', 403));
    }
    const user = await userService.updateUser(id, req.body);
    sendSuccess(res, user, 'User updated');
  } catch (err) {
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    await userService.deleteUser(id);
    sendSuccess(res, null, 'User deleted');
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };
