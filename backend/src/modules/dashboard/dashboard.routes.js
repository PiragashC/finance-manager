const express = require('express');
const router = express.Router();
const protect = require('../../middleware/authMiddleware');
const {
  getSummary,
  getExpenseDistribution,
  getMonthlyOverview,
  getBudgetVsActual,
  getRecentTransactions
} = require('./dashboard.controller');

router.use(protect);

router.get('/summary', getSummary);
router.get('/expense-distribution', getExpenseDistribution);
router.get('/monthly-overview', getMonthlyOverview);
router.get('/budget-vs-actual', getBudgetVsActual);
router.get('/recent-transactions', getRecentTransactions);

module.exports = router;
