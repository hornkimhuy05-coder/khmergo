const favoriteService = require('./favorite.service');
const { sendSuccess } = require('../../core/utils/response');

const getMyFavorites = async (req, res, next) => {
  try {
    const favorites = await favoriteService.getMyFavorites(req.user.id);
    sendSuccess(res, favorites);
  } catch (err) {
    next(err);
  }
};

const addFavorite = async (req, res, next) => {
  try {
    const fav = await favoriteService.addFavorite(req.body, req.user.id);
    sendSuccess(res, fav, 'Added to favorites', 201);
  } catch (err) {
    next(err);
  }
};

const removeFavorite = async (req, res, next) => {
  try {
    await favoriteService.removeFavorite(parseInt(req.params.id, 10), req.user.id);
    sendSuccess(res, null, 'Removed from favorites');
  } catch (err) {
    next(err);
  }
};

module.exports = { getMyFavorites, addFavorite, removeFavorite };
