const asyncHandler = require('express-async-handler');
const categoryService = require('./category.service');
const ApiResponse = require('../../utils/apiResponse');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Private
const getCategories = asyncHandler(async (req, res) => {
  const categories = await categoryService.getCategories(req.user.id, req.query.type);
  res.status(200).json(new ApiResponse(200, categories, 'Categories retrieved successfully'));
});

// @desc    Create category
// @route   POST /api/categories
// @access  Private
const createCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.createCategory(req.user.id, req.body);
  res.status(201).json(new ApiResponse(201, category, 'Category created successfully'));
});

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Private
const updateCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.updateCategory(req.user.id, req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, category, 'Category updated successfully'));
});

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private
const deleteCategory = asyncHandler(async (req, res) => {
  await categoryService.deleteCategory(req.user.id, req.params.id);
  res.status(200).json(new ApiResponse(200, null, 'Category deleted successfully'));
});

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };
