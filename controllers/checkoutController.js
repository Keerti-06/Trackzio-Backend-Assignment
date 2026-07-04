const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const { findActiveCart, isValidObjectId } = require('../utils/cartHelpers');
const calculateCheckout = require('../utils/discountCalculator');

const getCheckoutSummary = async (req, res) => {
  const { userId } = req.params;

  if (!isValidObjectId(userId)) {
    return errorResponse(res, 400, 'Invalid user ID format');
  }

  const user = await User.findById(userId);

  if (!user) {
    return errorResponse(res, 404, 'User not found');
  }

  const cart = await findActiveCart(userId);

  if (!cart) {
    return errorResponse(res, 404, 'Active cart not found');
  }

  const summary = calculateCheckout(cart.items);

  return successResponse(res, 200, 'Checkout summary', summary);
};

module.exports = { getCheckoutSummary };
