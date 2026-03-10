const express = require('express');
const router = express.Router();
const validateRequest = require('../../middleware/validateRequest');
const protect = require('../../middleware/authMiddleware');
const { createBudgetValidation, updateBudgetValidation } = require('./budget.validation');
const { getBudgets, createBudget, updateBudget, deleteBudget, getBudgetProgress } = require('./budget.controller');

router.use(protect); // All routes require authentication

router.get('/progress', getBudgetProgress);

router.route('/')
  .get(getBudgets)
  .post(validateRequest(createBudgetValidation), createBudget);

router.route('/:id')
  .put(validateRequest(updateBudgetValidation), updateBudget)
  .delete(deleteBudget);

module.exports = router;
