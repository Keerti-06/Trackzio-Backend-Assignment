const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const {
  findActiveCart,
  getOrCreateActiveCart,
  findItemInCart,
  isValidObjectId,
} = require('../utils/cartHelpers');

const addItem = async (req, res) => {
  const { userId } = req.params;
  const { productId, productName, category, price, quantity } = req.body;

  if (!isValidObjectId(userId)) {
    return errorResponse(res, 400, 'Invalid user ID format');
  }

  const user = await User.findById(userId);
  if (!user) {
    return errorResponse(res, 404, 'User not found');
  }

  if (!productId || !productName || !category || price == null || quantity == null) {
    return errorResponse(res, 400, 'All item fields are required');
  }

  if (price < 1 || quantity < 1) {
    return errorResponse(res, 400, 'Price and quantity must be at least 1');
  }

  const cart = await getOrCreateActiveCart(userId);
  const existingItem = findItemInCart(cart, productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({ productId, productName, category, price, quantity });
  }

  await cart.save();

  return successResponse(res, 200, 'Item added to cart', cart);
};

const getCart = async (req, res) => {
  const { userId } = req.params;

  if (!isValidObjectId(userId)) {
    return errorResponse(res, 400, 'Invalid user ID format');
  }

  const cart = await findActiveCart(userId);

  if (!cart) {
    return errorResponse(res, 404, 'Active cart not found');
  }

  return successResponse(res, 200, 'Cart retrieved successfully', cart);
};

const updateItemQuantity = async (req, res) => {
  const { userId, productId } = req.params;
  const { quantity } = req.body;

  if (!isValidObjectId(userId)) {
    return errorResponse(res, 400, 'Invalid user ID format');
  }

  if (quantity == null || quantity < 1) {
    return errorResponse(res, 400, 'Quantity must be at least 1');
  }

  const cart = await findActiveCart(userId);

  if (!cart) {
    return errorResponse(res, 404, 'Active cart not found');
  }

  const item = findItemInCart(cart, productId);

  if (!item) {
    return errorResponse(res, 404, 'Product not found in cart');
  }

  item.quantity = quantity;
  await cart.save();

  return successResponse(res, 200, 'Item quantity updated successfully', cart);
};

const removeItem = async (req, res) => {
  const { userId, productId } = req.params;

  if (!isValidObjectId(userId)) {
    return errorResponse(res, 400, 'Invalid user ID format');
  }

  const cart = await findActiveCart(userId);

  if (!cart) {
    return errorResponse(res, 404, 'Active cart not found');
  }

  const itemIndex = cart.items.findIndex((item) => item.productId === productId);

  if (itemIndex === -1) {
    return errorResponse(res, 404, 'Product not found in cart');
  }

  cart.items.splice(itemIndex, 1);
  await cart.save();

  return successResponse(res, 200, 'Item removed from cart', cart);
};

module.exports = { addItem, getCart, updateItemQuantity, removeItem };
