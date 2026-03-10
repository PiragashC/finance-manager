const Transaction = require('../../models/Transaction');
const Category = require('../../models/Category');

const getTransactions = async (userId, queryParams) => {
  const { fromDate, toDate, category, type } = queryParams;

  const query = { userId };

  if (fromDate || toDate) {
    query.date = {};
    if (fromDate) query.date.$gte = new Date(fromDate);
    if (toDate) query.date.$lte = new Date(toDate);
  }

  if (category) {
    query.categoryId = category;
  }

  if (type) {
    query.type = type;
  }

  return await Transaction.find(query).populate('categoryId', 'name type').sort({ date: -1 });
};

const getTransactionById = async (userId, transactionId) => {
  const transaction = await Transaction.findOne({ _id: transactionId, userId }).populate('categoryId', 'name type');
  
  if (!transaction) {
    throw new Error('Transaction not found or unauthorized');
  }

  return transaction;
};

const createTransaction = async (userId, transactionData) => {
  const { title, amount, categoryId, type, date, note } = transactionData;

  const category = await Category.findOne({ _id: categoryId, userId });
  if (!category) {
    throw new Error('Invalid category or unauthorized');
  }

  if (category.type !== type) {
    throw new Error('Transaction type does not match category type');
  }

  const transaction = await Transaction.create({
    userId,
    title,
    amount,
    categoryId,
    type,
    date,
    note,
  });

  return await Transaction.findById(transaction._id).populate('categoryId', 'name type');
};

const updateTransaction = async (userId, transactionId, transactionData) => {
  const transaction = await Transaction.findOne({ _id: transactionId, userId });

  if (!transaction) {
    throw new Error('Transaction not found or unauthorized');
  }

  const { title, amount, categoryId, type, date, note } = transactionData;

  if (categoryId !== transaction.categoryId.toString()) {
    const category = await Category.findOne({ _id: categoryId, userId });
    if (!category) {
      throw new Error('Invalid category or unauthorized');
    }
    if (category.type !== type) {
      throw new Error('Transaction type does not match category type');
    }
  } else if (type !== transaction.type) {
     const category = await Category.findOne({ _id: categoryId, userId });
     if (category.type !== type) {
       throw new Error('Transaction type does not match category type');
     }
  }

  transaction.title = title;
  transaction.amount = amount;
  transaction.categoryId = categoryId;
  transaction.type = type;
  transaction.date = date;
  transaction.note = note || transaction.note;

  await transaction.save();

  return await Transaction.findById(transaction._id).populate('categoryId', 'name type');
};

const deleteTransaction = async (userId, transactionId) => {
  const transaction = await Transaction.findOne({ _id: transactionId, userId });

  if (!transaction) {
    throw new Error('Transaction not found or not authorized');
  }

  await transaction.deleteOne();
  return { id: transactionId };
};

module.exports = {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction,
};
