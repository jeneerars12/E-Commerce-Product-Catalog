const Category = require('../models/Category');
const Product = require('../models/Product');
const APIFeatures = require('../utils/apiFeatures');
const AppError = require('../utils/appError');

exports.getAllCategories = async (queryString) => {
  const sanitized = { ...queryString };
  delete sanitized.isActive;
  const baseQuery = Category.find({ isActive: true });
  const features = new APIFeatures(baseQuery, sanitized).filter().sort().limitFields().paginate();
  return features.query;
};

exports.getCategoryById = async (id) => {
  const category = await Category.findOne({ _id: id, isActive: true });
  if (!category) throw new AppError('No category found with that id', 404);
  return category;
};

exports.createCategory = async (payload) => {
  if (payload.parentCategory) {
    const parent = await Category.findById(payload.parentCategory);
    if (!parent) throw new AppError('No parent category found with that id', 400);
  }
  return Category.create(payload);
};

exports.updateCategory = async (id, payload) => {
  const category = await Category.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!category) throw new AppError('No category found with that id', 404);
  return category;
};

exports.deleteCategory = async (id) => {
  const inUse = await Product.exists({ category: id, isActive: true });
  if (inUse) {
    throw new AppError('Cannot delete a category that still has active products', 400);
  }
  const category = await Category.findByIdAndUpdate(id, { isActive: false }, { new: true });
  if (!category) throw new AppError('No category found with that id', 404);
  return category;
};
