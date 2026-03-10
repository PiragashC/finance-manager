const asyncHandler = require('express-async-handler');
const transactionService = require('./transaction.service');
const ApiResponse = require('../../utils/apiResponse');

// @desc    Get transactions
// @route   GET /api/transactions
// @access  Private
const getTransactions = asyncHandler(async (req, res) => {
  const transactions = await transactionService.getTransactions(req.user.id, req.query);
  res.status(200).json(new ApiResponse(200, transactions, 'Transactions retrieved successfully'));
});

// @desc    Get single transaction
// @route   GET /api/transactions/:id
// @access  Private
const getTransactionById = asyncHandler(async (req, res) => {
  const transaction = await transactionService.getTransactionById(req.user.id, req.params.id);
  res.status(200).json(new ApiResponse(200, transaction, 'Transaction retrieved successfully'));
});

// @desc    Create transaction
// @route   POST /api/transactions
// @access  Private
const createTransaction = asyncHandler(async (req, res) => {
  const transaction = await transactionService.createTransaction(req.user.id, req.body);
  res.status(201).json(new ApiResponse(201, transaction, 'Transaction created successfully'));
});

// @desc    Update transaction
// @route   PUT /api/transactions/:id
// @access  Private
const updateTransaction = asyncHandler(async (req, res) => {
  const transaction = await transactionService.updateTransaction(req.user.id, req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, transaction, 'Transaction updated successfully'));
});

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
// @access  Private
const deleteTransaction = asyncHandler(async (req, res) => {
  await transactionService.deleteTransaction(req.user.id, req.params.id);
  res.status(200).json(new ApiResponse(200, null, 'Transaction deleted successfully'));
});

module.exports = {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction
};
