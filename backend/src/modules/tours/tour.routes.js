const express = require('express');
const router = express.Router();
const tourController = require('./tour.controller');
const { verifyToken, isAdmin } = require('../../core/middlewares/auth.middleware');
const validate = require('../../core/middlewares/validate.middleware');
const { createTourSchema, updateTourSchema } = require('./tour.validator');

router.get('/', tourController.getAll);
router.get('/:id', tourController.getById);
router.post('/', verifyToken, isAdmin, validate(createTourSchema), tourController.create);
router.put('/:id', verifyToken, isAdmin, validate(updateTourSchema), tourController.update);
router.delete('/:id', verifyToken, isAdmin, tourController.remove);

module.exports = router;
