const express = require('express');
const router = express.Router();
const restaurantController = require('./restaurant.controller');
const { verifyToken, isAdmin } = require('../../core/middlewares/auth.middleware');
const validate = require('../../core/middlewares/validate.middleware');
const { createRestaurantSchema, updateRestaurantSchema } = require('./restaurant.validator');

router.get('/', restaurantController.getAll);
router.get('/:id', restaurantController.getById);
router.post('/', verifyToken, isAdmin, validate(createRestaurantSchema), restaurantController.create);
router.put('/:id', verifyToken, isAdmin, validate(updateRestaurantSchema), restaurantController.update);
router.delete('/:id', verifyToken, isAdmin, restaurantController.remove);

module.exports = router;
