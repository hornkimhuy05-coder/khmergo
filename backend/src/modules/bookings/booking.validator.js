const Joi = require('joi');

const createBookingSchema = Joi.object({
  booking_type: Joi.string().valid('tour', 'hotel').required(),
  reference_id: Joi.number().integer().positive().required(),
  check_in: Joi.date().iso().required(),
  check_out: Joi.date().iso().min(Joi.ref('check_in')).required(),
  persons: Joi.number().integer().min(1).required(),
  total_price: Joi.number().positive().required(),
});

const updateStatusSchema = Joi.object({
  status: Joi.string().valid('pending', 'confirmed', 'cancelled', 'completed').required(),
});

module.exports = { createBookingSchema, updateStatusSchema };
