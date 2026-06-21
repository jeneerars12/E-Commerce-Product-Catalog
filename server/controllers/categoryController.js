const categoryService = require('../services/categoryService');
const catchAsync = require('../utils/catchAsync');

// GET /api/v1/categories
exports.getAllCategories = catchAsync(async (req, res) => {
  const categories = await categoryService.getAllCategories(req.query);
  res.status(200).json({ status: 'success', results: categories.length, data: { categories } });
});

// GET /api/v1/categories/:id
exports.getCategory = catchAsync(async (req, res) => {
  const category = await categoryService.getCategoryById(req.params.id);
  res.status(200).json({ status: 'success', data: { category } });
});

// POST /api/v1/categories
exports.createCategory = catchAsync(async (req, res) => {
  const category = await categoryService.createCategory(req.body);
  res.status(201).json({ status: 'success', data: { category } });
});

// PATCH /api/v1/categories/:id
exports.updateCategory = catchAsync(async (req, res) => {
  const category = await categoryService.updateCategory(req.params.id, req.body);
  res.status(200).json({ status: 'success', data: { category } });
});

// DELETE /api/v1/categories/:id  (soft delete, blocked while in use)
exports.deleteCategory = catchAsync(async (req, res) => {
  await categoryService.deleteCategory(req.params.id);
  res.status(204).json({ status: 'success', data: null });
});
