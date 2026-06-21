const express = require('express');
const categoryController = require('../controllers/categoryController');
const {
  createCategoryValidation,
  updateCategoryValidation,
  mongoIdParam,
  runValidation,
} = require('../middleware/validators');

const router = express.Router();

router
  .route('/')
  .get(categoryController.getAllCategories)
  .post(createCategoryValidation, categoryController.createCategory);

router
  .route('/:id')
  .get(mongoIdParam('id'), runValidation, categoryController.getCategory)
  .patch(updateCategoryValidation, categoryController.updateCategory)
  .delete(mongoIdParam('id'), runValidation, categoryController.deleteCategory);

module.exports = router;
