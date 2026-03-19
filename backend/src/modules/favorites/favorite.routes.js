const express = require('express');
const router = express.Router();
const favoriteController = require('./favorite.controller');
const { verifyToken } = require('../../core/middlewares/auth.middleware');

router.get('/', verifyToken, favoriteController.getMyFavorites);
router.post('/', verifyToken, favoriteController.addFavorite);
router.delete('/:id', verifyToken, favoriteController.removeFavorite);

module.exports = router;
