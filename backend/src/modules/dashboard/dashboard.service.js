const Transaction = require('../../models/Transaction');
const Budget = require('../../models/Budget');
const Category = require('../../models/Category');
const mongoose = require('mongoose');
const { TRANSACTION_TYPES } = require('../../utils/constants');

const getSummary = async (userId) => {
  const transactions = await Transaction.find({ userId });

  let totalIncome = 0;
  let totalExpenses = 0;

  transactions.forEach((tx) => {
    if (tx.type === TRANSACTION_TYPES.INCOME) {
      totalIncome += tx.amount;
    } else if (tx.type === TRANSACTION_TYPES.EXPENSE) {
      totalExpenses += tx.amount;
    }
  });

  const currentBalance = totalIncome - totalExpenses;

  // Simple budget usage overview for current month
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();

  const budgets = await Budget.find({ userId, month: currentMonth, year: currentYear });
  
  const startDate = new Date(currentYear, currentMonth - 1, 1);
  const endDate = new Date(currentYear, currentMonth, 0, 23, 59, 59);

  let totalBudgetAmount = 0;
  budgets.forEach(b => totalBudgetAmount += b.amount);

  const currentMonthExpenses = await Transaction.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        type: TRANSACTION_TYPES.EXPENSE,
        date: { $gte: startDate, $lte: endDate }
      }
    },
    {
      $group: {
        _id: null,
        total: { $sum: '$amount' }
      }
    }
  ]);

  const totalSpentThisMonth = currentMonthExpenses.length > 0 ? currentMonthExpenses[0].total : 0;
  
  let budgetUsagePercentage = 0;
  if (totalBudgetAmount > 0) {
    budgetUsagePercentage = (totalSpentThisMonth / totalBudgetAmount) * 100;
  }

  return {
    totalIncome,
    totalExpenses,
    currentBalance,
    budgetUsageOverview: {
      budgeted: totalBudgetAmount,
      spent: totalSpentThisMonth,
      percentage: budgetUsagePercentage
    }
  };
};

const getExpenseDistribution = async (userId) => {
  const expenses = await Transaction.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        type: TRANSACTION_TYPES.EXPENSE
      }
    },
    {
      $group: {
        _id: '$categoryId',
        total: { $sum: '$amount' }
      }
    }
  ]);

  const categoryIds = expenses.map(e => e._id);
  const categories = await Category.find({ _id: { $in: categoryIds } });

  const distribution = expenses.map(e => {
    const category = categories.find(c => c._id.toString() === e._id.toString());
    return {
      categoryId: e._id,
      categoryName: category ? category.name : 'Unknown',
      amount: e.total
    };
  });

  return distribution;
};

const getMonthlyOverview = async (userId) => {
  // Get last 6 months data
  const d = new Date();
  d.setMonth(d.getMonth() - 5);
  d.setDate(1); d.setHours(0,0,0,0);

  const transactions = await Transaction.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: { $gte: d }
      }
    },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
          type: "$type"
        },
        total: { $sum: "$amount" }
      }
    }
  ]);

  const monthlyData = {};
  
  // Initialize last 6 months
  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
    monthlyData[key] = { month: date.toLocaleString('default', { month: 'short' }), income: 0, expense: 0 };
  }

  transactions.forEach(t => {
    const key = `${t._id.year}-${t._id.month}`;
    if (monthlyData[key]) {
      if (t._id.type === TRANSACTION_TYPES.INCOME) {
        monthlyData[key].income = t.total;
      } else {
        monthlyData[key].expense = t.total;
      }
    }
  });

  return Object.values(monthlyData);
};

const getBudgetVsActual = async (userId) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();

  const budgets = await Budget.find({ userId, month: currentMonth, year: currentYear }).populate('categoryId', 'name');
  
  const startDate = new Date(currentYear, currentMonth - 1, 1);
  const endDate = new Date(currentYear, currentMonth, 0, 23, 59, 59);

  const expenses = await Transaction.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        type: TRANSACTION_TYPES.EXPENSE,
        date: { $gte: startDate, $lte: endDate }
      }
    },
    {
      $group: {
        _id: '$categoryId',
        total: { $sum: '$amount' }
      }
    }
  ]);

  const expenseMap = {};
  expenses.forEach(e => {
    expenseMap[e._id.toString()] = e.total;
  });

  // Include budgets and expenses for categories even if not budgeted
  const uniqueCategories = new Set(budgets.map(b => b.categoryId._id.toString()));
  expenses.forEach(e => uniqueCategories.add(e._id.toString()));

  const allCategories = await Category.find({ _id: { $in: Array.from(uniqueCategories) } });
  
  const result = allCategories.map(cat => {
    const budget = budgets.find(b => b.categoryId._id.toString() === cat._id.toString());
    const spent = expenseMap[cat._id.toString()] || 0;
    
    return {
      categoryId: cat._id,
      categoryName: cat.name,
      allocated: budget ? budget.amount : 0,
      spent: spent
    };
  });

  return result;
};

const getRecentTransactions = async (userId) => {
  return await Transaction.find({ userId })
    .populate('categoryId', 'name type')
    .sort({ date: -1 })
    .limit(5);
};

module.exports = {
  getSummary,
  getExpenseDistribution,
  getMonthlyOverview,
  getBudgetVsActual,
  getRecentTransactions
};
