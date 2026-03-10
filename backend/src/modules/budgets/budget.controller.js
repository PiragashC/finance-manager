const asyncHandler = require('express-async-handler');
const budgetService = require('./budget.service');
const ApiResponse = require('../../utils/apiResponse');

// @desc    Get all budgets
// @route   GET /api/budgets
// @access  Private
const getBudgets = asyncHandler(async (req, res) => {
  const budgets = await budgetService.getBudgets(req.user.id);
  res.status(200).json(new ApiResponse(200, budgets, 'Budgets retrieved successfully'));
});

// @desc    Create budget
// @route   POST /api/budgets
// @access  Private
const createBudget = asyncHandler(async (req, res) => {
  const budget = await budgetService.createBudget(req.user.id, req.body);
  res.status(201).json(new ApiResponse(201, budget, 'Budget created successfully'));
});

// @desc    Update budget
// @route   PUT /api/budgets/:id
// @access  Private
const updateBudget = asyncHandler(async (req, res) => {
  const budget = await budgetService.updateBudget(req.user.id, req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, budget, 'Budget updated successfully'));
});

// @desc    Delete budget
// @route   DELETE /api/budgets/:id
// @access  Private
const deleteBudget = asyncHandler(async (req, res) => {
  await budgetService.deleteBudget(req.user.id, req.params.id);
  res.status(200).json(new ApiResponse(200, null, 'Budget deleted successfully'));
});

// @desc    Get budget progress
// @route   GET /api/budgets/progress
// @access  Private
const getBudgetProgress = asyncHandler(async (req, res) => {
  const { month, year } = req.query;
  const currentMonth = month ? parseInt(month) : new Date().getMonth() + 1;
  const currentYear = year ? parseInt(year) : new Date().getFullYear();

  const progress = await budgetService.getBudgetProgress(req.user.id, currentMonth, currentYear);
  res.status(200).json(new ApiResponse(200, progress, 'Budget progress retrieved successfully'));
});

module.exports = { getBudgets, createBudget, updateBudget, deleteBudget, getBudgetProgress };
