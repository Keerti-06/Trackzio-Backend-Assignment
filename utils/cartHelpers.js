const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const CART_STATUS = require('../constants/cartStatus');

const findActiveCart = (userId) =>
  Cart.findOne({ userId, status: CART_STATUS.ACTIVE });

const getOrCreateActiveCart = async (userId) => {
  let cart = await findActiveCart(userId);

  if (!cart) {
    try {
      cart = await Cart.create({ userId, status: CART_STATUS.ACTIVE });
    } catch (error) {
      if (error.code === 11000) {
        cart = await findActiveCart(userId);
      } else {
        throw error;
      }
    }
  }

  return cart;
};

const findItemInCart = (cart, productId) =>
  cart.items.find((item) => item.productId === productId);

const isValidObjectId = (id) => mongoose.isValidObjectId(id);

module.exports = {
  findActiveCart,
  getOrCreateActiveCart,
  findItemInCart,
  isValidObjectId,
};
