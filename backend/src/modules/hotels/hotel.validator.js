const Joi = require('joi');

const createHotelSchema = Joi.object({
  name: Joi.string().min(2).max(200).required(),
  description: Joi.string().allow('', null),
  province: Joi.string().max(100).required(),
  address: Joi.string().max(255).allow('', null),
  price_per_night: Joi.number().positive().required(),
  stars: Joi.number().integer().min(1).max(5).required(),
  image_url: Joi.string().uri().allow('', null),
  latitude: Joi.number().allow(null),
  longitude: Joi.number().allow(null),
  is_active: Joi.boolean(),
});

const updateHotelSchema = createHotelSchema.fork(
  ['name', 'province', 'price_per_night', 'stars'],
  (field) => field.optional()
);

module.exports = { createHotelSchema, updateHotelSchema };
