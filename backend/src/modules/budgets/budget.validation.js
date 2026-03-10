const Joi = require('joi');

const createBudgetValidation = Joi.object({
  categoryId: Joi.string().required(),
  amount: Joi.number().min(0.01).required(),
  month: Joi.number().min(1).max(12).required(),
  year: Joi.number().min(2000).required(),
});

const updateBudgetValidation = Joi.object({
  categoryId: Joi.string().required(),
  amount: Joi.number().min(0.01).required(),
  month: Joi.number().min(1).max(12).required(),
  year: Joi.number().min(2000).required(),
});

module.exports = {
  createBudgetValidation,
  updateBudgetValidation,
};
