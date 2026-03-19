const Joi = require('joi');

const CATEGORIES = ['temple', 'beach', 'waterfall', 'city', 'nature'];

const createDestinationSchema = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  description: Joi.string().allow('', null),
  province: Joi.string().max(100).required(),
  category: Joi.string().valid(...CATEGORIES).required(),
  image_url: Joi.string().uri().allow('', null),
  latitude: Joi.number().allow(null),
  longitude: Joi.number().allow(null),
  is_active: Joi.boolean(),
});

const updateDestinationSchema = createDestinationSchema.fork(
  ['name', 'province', 'category'],
  (field) => field.optional()
);

module.exports = { createDestinationSchema, updateDestinationSchema };
