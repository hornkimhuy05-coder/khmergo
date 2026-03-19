const express = require('express');
const router = express.Router();
const hotelController = require('./hotel.controller');
const { verifyToken, isAdmin } = require('../../core/middlewares/auth.middleware');
const validate = require('../../core/middlewares/validate.middleware');
const { createHotelSchema, updateHotelSchema } = require('./hotel.validator');

router.get('/', hotelController.getAll);
router.get('/:id', hotelController.getById);
router.post('/', verifyToken, isAdmin, validate(createHotelSchema), hotelController.create);
router.put('/:id', verifyToken, isAdmin, validate(updateHotelSchema), hotelController.update);
router.delete('/:id', verifyToken, isAdmin, hotelController.remove);

module.exports = router;
