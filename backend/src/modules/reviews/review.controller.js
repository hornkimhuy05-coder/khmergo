const reviewService = require('./review.service');
const { sendSuccess } = require('../../core/utils/response');
const AppError = require('../../core/errors/AppError');

const getReviews = async (req, res, next) => {
  try {
    const { type, ref_id } = req.query;
    if (!type || !ref_id) {
      return next(new AppError('Query params type and ref_id are required', 400));
    }
    const reviews = await reviewService.getReviews(type, parseInt(ref_id, 10));
    sendSuccess(res, reviews);
  } catch (err) {
    next(err);
  }
};

const createReview = async (req, res, next) => {
  try {
    const review = await reviewService.createReview(req.body, req.user.id);
    sendSuccess(res, review, 'Review created', 201);
  } catch (err) {
    next(err);
  }
};

const updateReview = async (req, res, next) => {
  try {
    const review = await reviewService.updateReview(
      parseInt(req.params.id, 10),
      req.body,
      req.user.id
    );
    sendSuccess(res, review, 'Review updated');
  } catch (err) {
    next(err);
  }
};

const deleteReview = async (req, res, next) => {
  try {
    await reviewService.deleteReview(parseInt(req.params.id, 10), req.user.id);
    sendSuccess(res, null, 'Review deleted');
  } catch (err) {
    next(err);
  }
};

module.exports = { getReviews, createReview, updateReview, deleteReview };
