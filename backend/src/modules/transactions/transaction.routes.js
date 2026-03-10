const express = require('express');
const router = express.Router();
const validateRequest = require('../../middleware/validateRequest');
const protect = require('../../middleware/authMiddleware');
const { createTransactionValidation, updateTransactionValidation } = require('./transaction.validation');
const {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction
} = require('./transaction.controller');

router.use(protect); // All routes require authentication

router.route('/')
  .get(getTransactions)
  .post(validateRequest(createTransactionValidation), createTransaction);

router.route('/:id')
  .get(getTransactionById)
  .put(validateRequest(updateTransactionValidation), updateTransaction)
  .delete(deleteTransaction);

module.exports = router;
