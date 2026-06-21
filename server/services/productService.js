const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
const APIFeatures = require('../utils/apiFeatures');
const AppError = require('../utils/appError');

/**
 * Accepts either a Category ObjectId or a human-readable slug in
 * req.query.category and resolves it to an ObjectId string so APIFeatures
 * can filter on it directly. Keeps the "category by slug" convenience out
 * of the controller and out of APIFeatures (which stays generic).
 */
async function resolveCategoryFilter(queryString) {
  const resolved = { ...queryString };
  // isActive is owned by the service (soft-delete flag), never by the client.
  delete resolved.isActive;
  if (resolved.category && !mongoose.isValidObjectId(resolved.category)) {
    const category = await Category.findOne({ slug: resolved.category }).select('_id');
    resolved.category = category ? category._id.toString() : '__no_match__';
  }
  return resolved;
}

exports.getAllProducts = async (rawQuery) => {
  const queryString = await resolveCategoryFilter(rawQuery);

  // Only ever return active products through the public catalog endpoint.
  const baseQuery = Product.find({ isActive: true }).populate('category', 'name slug');

  const features = new APIFeatures(baseQuery, queryString).search().filter();

  // Count against the same filter conditions before pagination is applied,
  // so the client gets an accurate total/page count.
  const total = await Product.countDocuments(features.query.getFilter());

  features.sort().limitFields().paginate();
  const products = await features.query;

  const { page, limit } = features.meta;
  return {
    products,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.max(Math.ceil(total / limit), 1),
      hasNextPage: page * limit < total,
      hasPrevPage: page > 1,
    },
  };
};

exports.getProductById = async (id) => {
  const product = await Product.findOne({ _id: id, isActive: true }).populate('category', 'name slug');
  if (!product) throw new AppError('No product found with that id', 404);
  return product;
};

exports.createProduct = async (payload) => {
  const category = await Category.findById(payload.category);
  if (!category) throw new AppError('No category found with that id', 400);
  return Product.create(payload);
};

exports.updateProduct = async (id, payload) => {
  if (payload.category) {
    const category = await Category.findById(payload.category);
    if (!category) throw new AppError('No category found with that id', 400);
  }
  const product = await Product.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!product) throw new AppError('No product found with that id', 404);
  return product;
};

exports.deleteProduct = async (id) => {
  // Soft delete: keeps order history / referential integrity intact while
  // removing the item from the public catalog.
  const product = await Product.findByIdAndUpdate(id, { isActive: false }, { new: true });
  if (!product) throw new AppError('No product found with that id', 404);
  return product;
};
