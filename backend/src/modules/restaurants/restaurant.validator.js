const Joi = require('joi');

const CUISINE_TYPES = ['khmer', 'chinese', 'western', 'thai', 'japanese'];

const createRestaurantSchema = Joi.object({
  name: Joi.string().min(2).max(200).required(),
  description: Joi.string().allow('', null),
  province: Joi.string().max(100).required(),
  address: Joi.string().max(255).allow('', null),
  cuisine_type: Joi.string().valid(...CUISINE_TYPES).required(),
  price_range: Joi.number().integer().min(1).max(4).required(),
  image_url: Joi.string().uri().allow('', null),
  latitude: Joi.number().allow(null),
  longitude: Joi.number().allow(null),
  is_active: Joi.boolean(),
});

const updateRestaurantSchema = createRestaurantSchema.fork(
  ['name', 'province', 'cuisine_type', 'price_range'],
  (field) => field.optional()
);

module.exports = { createRestaurantSchema, updateRestaurantSchema };
