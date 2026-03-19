const express = require('express');
const router = express.Router();
const bookingController = require('./booking.controller');
const { verifyToken, isAdmin } = require('../../core/middlewares/auth.middleware');
const validate = require('../../core/middlewares/validate.middleware');
const { createBookingSchema, updateStatusSchema } = require('./booking.validator');

router.get('/', verifyToken, bookingController.getMyBookings);
router.get('/:id', verifyToken, bookingController.getById);
router.post('/', verifyToken, validate(createBookingSchema), bookingController.create);
router.put('/:id/status', verifyToken, isAdmin, validate(updateStatusSchema), bookingController.updateStatus);
router.delete('/:id', verifyToken, bookingController.cancel);

module.exports = router;
