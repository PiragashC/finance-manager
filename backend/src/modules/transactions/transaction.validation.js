const Joi = require('joi');
const { TRANSACTION_TYPES } = require('../../utils/constants');

const createTransactionValidation = Joi.object({
  title: Joi.string().required(),
  amount: Joi.number().min(0.01).required(),
  categoryId: Joi.string().required(),
  type: Joi.string().valid(TRANSACTION_TYPES.INCOME, TRANSACTION_TYPES.EXPENSE).required(),
  date: Joi.date().required(),
  note: Joi.string().allow('', null).optional(),
});

const updateTransactionValidation = Joi.object({
  title: Joi.string().required(),
  amount: Joi.number().min(0.01).required(),
  categoryId: Joi.string().required(),
  type: Joi.string().valid(TRANSACTION_TYPES.INCOME, TRANSACTION_TYPES.EXPENSE).required(),
  date: Joi.date().required(),
  note: Joi.string().allow('', null).optional(),
});

module.exports = {
  createTransactionValidation,
  updateTransactionValidation,
};
