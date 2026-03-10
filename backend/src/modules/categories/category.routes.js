const express = require('express');
const router = express.Router();
const validateRequest = require('../../middleware/validateRequest');
const protect = require('../../middleware/authMiddleware');
const { createCategoryValidation, updateCategoryValidation } = require('./category.validation');
const { getCategories, createCategory, updateCategory, deleteCategory } = require('./category.controller');

router.use(protect); // All routes require authentication

router.route('/')
  .get(getCategories)
  .post(validateRequest(createCategoryValidation), createCategory);

router.route('/:id')
  .put(validateRequest(updateCategoryValidation), updateCategory)
  .delete(deleteCategory);

module.exports = router;
