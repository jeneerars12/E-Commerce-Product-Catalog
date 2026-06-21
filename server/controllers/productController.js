const productService = require('../services/productService');
const catchAsync = require('../utils/catchAsync');

// GET /api/v1/products
exports.getAllProducts = catchAsync(async (req, res) => {
  const { products, pagination } = await productService.getAllProducts(req.query);
  res.status(200).json({
    status: 'success',
    results: products.length,
    pagination,
    data: { products },
  });
});

// GET /api/v1/products/:id
exports.getProduct = catchAsync(async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  res.status(200).json({ status: 'success', data: { product } });
});

// POST /api/v1/products
exports.createProduct = catchAsync(async (req, res) => {
  const product = await productService.createProduct(req.body);
  res.status(201).json({ status: 'success', data: { product } });
});

// PATCH /api/v1/products/:id
exports.updateProduct = catchAsync(async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  res.status(200).json({ status: 'success', data: { product } });
});

// DELETE /api/v1/products/:id  (soft delete)
exports.deleteProduct = catchAsync(async (req, res) => {
  await productService.deleteProduct(req.params.id);
  res.status(204).json({ status: 'success', data: null });
});
