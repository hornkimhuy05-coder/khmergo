const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');
const validate = require('../../core/middlewares/validate.middleware');
const { verifyToken } = require('../../core/middlewares/auth.middleware');
const { authRateLimiter } = require('../../core/middlewares/rateLimiter.middleware');
const { registerSchema, loginSchema } = require('./auth.validator');

router.post('/register', authRateLimiter, validate(registerSchema), authController.register);
router.post('/login', authRateLimiter, validate(loginSchema), authController.login);
router.post('/logout', authController.logout);
router.get('/me', verifyToken, authController.getMe);

module.exports = router;
