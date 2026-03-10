const Budget = require('../../models/Budget');
const Category = require('../../models/Category');
const Transaction = require('../../models/Transaction');
const mongoose = require('mongoose');
const { TRANSACTION_TYPES } = require('../../utils/constants');

const getBudgets = async (userId) => {
  return await Budget.find({ userId }).populate('categoryId', 'name type');
};

const createBudget = async (userId, budgetData) => {
  const { categoryId, amount, month, year } = budgetData;

  const category = await Category.findOne({ _id: categoryId, userId });
  if (!category) {
    throw new Error('Invalid category or unauthorized');
  }

  if (category.type !== TRANSACTION_TYPES.EXPENSE) {
    throw new Error('Budgets can only be set for expense categories');
  }

  const existingBudget = await Budget.findOne({ userId, categoryId, month, year });
  if (existingBudget) {
    throw new Error('Budget already exists for this category in the specified month and year');
  }

  const budget = await Budget.create({
    userId,
    categoryId,
    amount,
    month,
    year,
  });

  return await Budget.findById(budget._id).populate('categoryId', 'name type');
};

const updateBudget = async (userId, budgetId, budgetData) => {
  const budget = await Budget.findOne({ _id: budgetId, userId });

  if (!budget) {
    throw new Error('Budget not found or unauthorized');
  }

  const { categoryId, amount, month, year } = budgetData;

  if (categoryId !== budget.categoryId.toString() || month !== budget.month || year !== budget.year) {
    const existingBudget = await Budget.findOne({ userId, categoryId, month, year });
    if (existingBudget) {
      throw new Error('Budget already exists for this category in the specified month and year');
    }
    
    if (categoryId !== budget.categoryId.toString()) {
       const category = await Category.findOne({ _id: categoryId, userId });
       if (!category) {
         throw new Error('Invalid category or unauthorized');
       }
       if (category.type !== TRANSACTION_TYPES.EXPENSE) {
         throw new Error('Budgets can only be set for expense categories');
       }
    }
  }

  budget.categoryId = categoryId;
  budget.amount = amount;
  budget.month = month;
  budget.year = year;

  await budget.save();

  return await Budget.findById(budget._id).populate('categoryId', 'name type');
};

const deleteBudget = async (userId, budgetId) => {
  const budget = await Budget.findOne({ _id: budgetId, userId });

  if (!budget) {
    throw new Error('Budget not found or not authorized');
  }

  await budget.deleteOne();
  return { id: budgetId };
};

const getBudgetProgress = async (userId, month, year) => {
  const budgets = await Budget.find({ userId, month, year }).populate('categoryId', 'name');
  
  // Need to get actual expenses for these budget categories in given month
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59);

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
        totalSpent: { $sum: '$amount' }
      }
    }
  ]);

  const expenseMap = {};
  expenses.forEach(exp => {
    expenseMap[exp._id.toString()] = exp.totalSpent;
  });

  return budgets.map(budget => {
    const spent = expenseMap[budget.categoryId._id.toString()] || 0;
    return {
      _id: budget._id,
      category: budget.categoryId,
      amount: budget.amount,
      spent: spent,
      remaining: budget.amount - spent,
      percentageUsed: budget.amount > 0 ? (spent / budget.amount) * 100 : 0
    };
  });
};

module.exports = {
  getBudgets,
  createBudget,
  updateBudget,
  deleteBudget,
  getBudgetProgress,
};
