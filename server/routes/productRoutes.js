const express = require('express');
const productController = require('../controllers/productController');
const {
  createProductValidation,
  updateProductValidation,
  listProductsValidation,
  mongoIdParam,
  runValidation,
} = require('../middleware/validators');

const router = express.Router();

router
  .route('/')
  .get(listProductsValidation, productController.getAllProducts)
  .post(createProductValidation, productController.createProduct);

router
  .route('/:id')
  .get(mongoIdParam('id'), runValidation, productController.getProduct)
  .patch(updateProductValidation, productController.updateProduct)
  .delete(mongoIdParam('id'), runValidation, productController.deleteProduct);

module.exports = router;
