const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const { createUser, getUserById } = require('../controllers/userController');

const router = express.Router();

router.post('/', asyncHandler(createUser));
router.get('/:id', asyncHandler(getUserById));

module.exports = router;
