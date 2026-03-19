const favoriteRepository = require('./favorite.repository');
const AppError = require('../../core/errors/AppError');

const VALID_TYPES = ['destination', 'tour', 'hotel', 'restaurant'];

const getMyFavorites = async (userId) => {
  return favoriteRepository.findByUser(userId);
};

const addFavorite = async ({ favorite_type, reference_id }, userId) => {
  if (!VALID_TYPES.includes(favorite_type)) {
    throw new AppError('Invalid favorite type', 400);
  }
  const existing = await favoriteRepository.findDuplicate(userId, favorite_type, reference_id);
  if (existing) throw new AppError('Already in favorites', 409);
  const id = await favoriteRepository.create({ user_id: userId, favorite_type, reference_id });
  return favoriteRepository.findById(id);
};

const removeFavorite = async (id, userId) => {
  const fav = await favoriteRepository.findById(id);
  if (!fav) throw new AppError('Favorite not found', 404);
  if (fav.user_id !== userId) throw new AppError('Access denied', 403);
  await favoriteRepository.remove(id);
};

module.exports = { getMyFavorites, addFavorite, removeFavorite };
