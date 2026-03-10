const Joi = require('joi');
const { TRANSACTION_TYPES } = require('../../utils/constants');

const createCategoryValidation = Joi.object({
  name: Joi.string().required(),
  type: Joi.string().valid(TRANSACTION_TYPES.INCOME, TRANSACTION_TYPES.EXPENSE).required(),
});

const updateCategoryValidation = Joi.object({
  name: Joi.string().required(),
  type: Joi.string().valid(TRANSACTION_TYPES.INCOME, TRANSACTION_TYPES.EXPENSE).required(),
});

module.exports = {
  createCategoryValidation,
  updateCategoryValidation,
};
