const express = require('express');
const router = express.Router();
const destinationController = require('./destination.controller');
const { verifyToken, isAdmin } = require('../../core/middlewares/auth.middleware');
const validate = require('../../core/middlewares/validate.middleware');
const { createDestinationSchema, updateDestinationSchema } = require('./destination.validator');

router.get('/', destinationController.getAll);
router.get('/:id', destinationController.getById);
router.post('/', verifyToken, isAdmin, validate(createDestinationSchema), destinationController.create);
router.put('/:id', verifyToken, isAdmin, validate(updateDestinationSchema), destinationController.update);
router.delete('/:id', verifyToken, isAdmin, destinationController.remove);

module.exports = router;
