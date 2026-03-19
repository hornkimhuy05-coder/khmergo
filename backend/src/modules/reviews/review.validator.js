const Joi = require('joi');

const REVIEW_TYPES = ['destination', 'tour', 'hotel', 'restaurant'];

const createReviewSchema = Joi.object({
  review_type: Joi.string().valid(...REVIEW_TYPES).required(),
  reference_id: Joi.number().integer().positive().required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  comment: Joi.string().allow('', null),
});

const updateReviewSchema = Joi.object({
  rating: Joi.number().integer().min(1).max(5),
  comment: Joi.string().allow('', null),
}).min(1);

module.exports = { createReviewSchema, updateReviewSchema };
