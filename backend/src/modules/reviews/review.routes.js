const express = require('express');
const router = express.Router();
const reviewController = require('./review.controller');
const { verifyToken } = require('../../core/middlewares/auth.middleware');
const validate = require('../../core/middlewares/validate.middleware');
const { createReviewSchema, updateReviewSchema } = require('./review.validator');

router.get('/', reviewController.getReviews);
router.post('/', verifyToken, validate(createReviewSchema), reviewController.createReview);
router.put('/:id', verifyToken, validate(updateReviewSchema), reviewController.updateReview);
router.delete('/:id', verifyToken, reviewController.deleteReview);

module.exports = router;
