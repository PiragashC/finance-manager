const asyncHandler = require('express-async-handler');
const authService = require('./auth.service');
const ApiResponse = require('../../utils/apiResponse');

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
  const user = await authService.registerUser(req.body);
  res.status(201).json(new ApiResponse(201, user, 'User registered successfully'));
});

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.loginUser(email, password);
  res.status(200).json(new ApiResponse(200, user, 'User logged in successfully'));
});

// @desc    Logout a user
// @route   POST /api/auth/logout
// @access  Public
const logout = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, null, 'User logged out successfully'));
});

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getUserProfile(req.user.id);
  res.status(200).json(new ApiResponse(200, user, 'User profile retrieved'));
});

module.exports = { register, login, logout, getMe };
