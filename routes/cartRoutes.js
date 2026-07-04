const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const {
  addItem,
  getCart,
  updateItemQuantity,
  removeItem,
} = require('../controllers/cartController');

const router = express.Router();

router.post('/:userId/items', asyncHandler(addItem));
router.get('/:userId', asyncHandler(getCart));
router.put('/:userId/items/:productId', asyncHandler(updateItemQuantity));
router.delete('/:userId/items/:productId', asyncHandler(removeItem));

module.exports = router;
