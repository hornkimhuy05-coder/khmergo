const Joi = require('joi');

const createTourSchema = Joi.object({
  title: Joi.string().min(2).max(200).required(),
  description: Joi.string().allow('', null),
  price: Joi.number().positive().required(),
  duration_days: Joi.number().integer().min(1).required(),
  max_persons: Joi.number().integer().min(1).required(),
  destination_id: Joi.number().integer().required(),
  image_url: Joi.string().uri().allow('', null),
  is_active: Joi.boolean(),
});

const updateTourSchema = createTourSchema.fork(
  ['title', 'price', 'duration_days', 'max_persons', 'destination_id'],
  (field) => field.optional()
);

module.exports = { createTourSchema, updateTourSchema };
