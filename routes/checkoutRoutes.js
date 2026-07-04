const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const { getCheckoutSummary } = require('../controllers/checkoutController');

const router = express.Router();

router.get('/:userId', asyncHandler(getCheckoutSummary));

module.exports = router;
