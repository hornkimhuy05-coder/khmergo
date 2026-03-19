const reviewRepository = require('./review.repository');
const AppError = require('../../core/errors/AppError');

const getReviews = async (reviewType, referenceId) => {
  return reviewRepository.findByTypeAndRef(reviewType, referenceId);
};

const createReview = async (body, userId) => {
  const existing = await reviewRepository.findDuplicate(userId, body.review_type, body.reference_id);
  if (existing) throw new AppError('You have already reviewed this item', 409);
  const id = await reviewRepository.create({ ...body, user_id: userId });
  return reviewRepository.findById(id);
};

const updateReview = async (id, body, userId) => {
  const review = await reviewRepository.findById(id);
  if (!review) throw new AppError('Review not found', 404);
  if (review.user_id !== userId) throw new AppError('Access denied', 403);
  await reviewRepository.update(id, body);
  return reviewRepository.findById(id);
};

const deleteReview = async (id, userId) => {
  const review = await reviewRepository.findById(id);
  if (!review) throw new AppError('Review not found', 404);
  if (review.user_id !== userId) throw new AppError('Access denied', 403);
  await reviewRepository.remove(id);
};

module.exports = { getReviews, createReview, updateReview, deleteReview };
