const asyncHandler = require('express-async-handler');
const dashboardService = require('./dashboard.service');
const ApiResponse = require('../../utils/apiResponse');

// @desc    Get dashboard summary
// @route   GET /api/dashboard/summary
// @access  Private
const getSummary = asyncHandler(async (req, res) => {
  const summary = await dashboardService.getSummary(req.user.id);
  res.status(200).json(new ApiResponse(200, summary, 'Dashboard summary retrieved successfully'));
});

// @desc    Get expense distribution
// @route   GET /api/dashboard/expense-distribution
// @access  Private
const getExpenseDistribution = asyncHandler(async (req, res) => {
  const distribution = await dashboardService.getExpenseDistribution(req.user.id);
  res.status(200).json(new ApiResponse(200, distribution, 'Expense distribution retrieved successfully'));
});

// @desc    Get monthly overview
// @route   GET /api/dashboard/monthly-overview
// @access  Private
const getMonthlyOverview = asyncHandler(async (req, res) => {
  const overview = await dashboardService.getMonthlyOverview(req.user.id);
  res.status(200).json(new ApiResponse(200, overview, 'Monthly overview retrieved successfully'));
});

// @desc    Get budget vs actual
// @route   GET /api/dashboard/budget-vs-actual
// @access  Private
const getBudgetVsActual = asyncHandler(async (req, res) => {
  const budgetVsActual = await dashboardService.getBudgetVsActual(req.user.id);
  res.status(200).json(new ApiResponse(200, budgetVsActual, 'Budget vs actual retrieved successfully'));
});

// @desc    Get recent transactions
// @route   GET /api/dashboard/recent-transactions
// @access  Private
const getRecentTransactions = asyncHandler(async (req, res) => {
  const transactions = await dashboardService.getRecentTransactions(req.user.id);
  res.status(200).json(new ApiResponse(200, transactions, 'Recent transactions retrieved successfully'));
});

module.exports = {
  getSummary,
  getExpenseDistribution,
  getMonthlyOverview,
  getBudgetVsActual,
  getRecentTransactions
};
