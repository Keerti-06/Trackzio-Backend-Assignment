const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const { isValidObjectId } = require('../utils/cartHelpers');

const createUser = async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return errorResponse(res, 400, 'Name and email are required');
  }

  try {
    const user = await User.create({ name, email });
    return successResponse(res, 201, 'User created successfully', user);
  } catch (error) {
    if (error.code === 11000) {
      return errorResponse(res, 409, 'Email already exists');
    }
    if (error.name === 'ValidationError') {
      return errorResponse(res, 400, error.message);
    }
    throw error;
  }
};

const getUserById = async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return errorResponse(res, 400, 'Invalid user ID format');
  }

  const user = await User.findById(id);

  if (!user) {
    return errorResponse(res, 404, 'User not found');
  }

  return successResponse(res, 200, 'User retrieved successfully', user);
};

module.exports = { createUser, getUserById };
