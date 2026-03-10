const Category = require('../../models/Category');
const Transaction = require('../../models/Transaction');
const Budget = require('../../models/Budget');

const getCategories = async (userId, type) => {
  const query = { userId };
  if (type) {
    query.type = type;
  }
  return await Category.find(query).sort({ name: 1 });
};

const createCategory = async (userId, categoryData) => {
  const { name, type } = categoryData;

  const existingCategory = await Category.findOne({ userId, name: { $regex: new RegExp(`^${name}$`, 'i') }, type });

  if (existingCategory) {
    throw new Error('Category already exists for this type');
  }

  const category = await Category.create({
    userId,
    name,
    type,
  });

  return category;
};

const updateCategory = async (userId, categoryId, categoryData) => {
  const category = await Category.findOne({ _id: categoryId, userId });

  if (!category) {
    throw new Error('Category not found or authorized');
  }

  const { name, type } = categoryData;
  const existingCategory = await Category.findOne({
    userId,
    name: { $regex: new RegExp(`^${name}$`, 'i') },
    type,
    _id: { $ne: categoryId }
  });

  if (existingCategory) {
    throw new Error('Category with this name and type already exists');
  }

  category.name = name;
  category.type = type;
  await category.save();

  return category;
};

const deleteCategory = async (userId, categoryId) => {
  const category = await Category.findOne({ _id: categoryId, userId });

  if (!category) {
    throw new Error('Category not found or not authorized');
  }

  const transactionsUsingCategory = await Transaction.findOne({ categoryId });
  if (transactionsUsingCategory) {
    throw new Error('Cannot delete category as it is used in transactions');
  }

  const budgetUsingCategory = await Budget.findOne({ categoryId });
  if (budgetUsingCategory) {
    throw new Error('Cannot delete category as it is used in budgets');
  }

  await category.deleteOne();
  return { id: categoryId };
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
