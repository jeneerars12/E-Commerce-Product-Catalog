const { body, param, query, validationResult } = require('express-validator');
const AppError = require('../utils/appError');

/**
 * Runs after a chain of express-validator checks. Collects every failed
 * rule into one readable error instead of failing on the first one.
 */
const runValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors
      .array()
      .map((e) => `${e.path}: ${e.msg}`)
      .join('; ');
    return next(new AppError(message, 400));
  }
  return next();
};

const mongoIdParam = (paramName = 'id') =>
  param(paramName).isMongoId().withMessage(`${paramName} must be a valid id`);

const createProductValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 150 }).escape(),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 3000 }).escape(),
  body('price').notEmpty().withMessage('Price is required').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('discountPrice').optional().isFloat({ min: 0 }).withMessage('Discount price must be a positive number'),
  body('category').notEmpty().withMessage('Category is required').isMongoId().withMessage('Category must be a valid id'),
  body('brand').optional().trim().isLength({ max: 80 }).escape(),
  body('sku').trim().notEmpty().withMessage('SKU is required').isLength({ max: 40 }).escape(),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('images').optional().isArray().withMessage('Images must be an array of URLs'),
  body('images.*').optional().isURL().withMessage('Each image must be a valid URL'),
  body('tags').optional().isArray().withMessage('Tags must be an array'),
  body('tags.*').optional().trim().isLength({ max: 30 }).escape(),
  runValidation,
];

const updateProductValidation = [
  mongoIdParam('id'),
  body('name').optional().trim().isLength({ max: 150 }).escape(),
  body('description').optional().trim().isLength({ max: 3000 }).escape(),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('discountPrice').optional().isFloat({ min: 0 }).withMessage('Discount price must be a positive number'),
  body('category').optional().isMongoId().withMessage('Category must be a valid id'),
  body('brand').optional().trim().isLength({ max: 80 }).escape(),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('images').optional().isArray(),
  body('images.*').optional().isURL(),
  body('tags').optional().isArray(),
  body('tags.*').optional().trim().isLength({ max: 30 }).escape(),
  runValidation,
];

const listProductsValidation = [
  query('page').optional().isInt({ min: 1 }).withMessage('page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('limit must be between 1 and 100'),
  // Express's default ("extended") query parser turns ?price[gte]=100 into
  // req.query.price = { gte: '100' }, so the validator path uses dot
  // notation to reach the nested key.
  query('price.gte').optional().isFloat({ min: 0 }),
  query('price.lte').optional().isFloat({ min: 0 }),
  query('category').optional().trim().escape(),
  query('brand').optional().trim().escape(),
  query('search').optional().trim().isLength({ max: 100 }).escape(),
  runValidation,
];

const createCategoryValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 80 }).escape(),
  body('description').optional().trim().isLength({ max: 500 }).escape(),
  body('parentCategory').optional({ nullable: true }).isMongoId().withMessage('parentCategory must be a valid id'),
  runValidation,
];

const updateCategoryValidation = [
  mongoIdParam('id'),
  body('name').optional().trim().isLength({ max: 80 }).escape(),
  body('description').optional().trim().isLength({ max: 500 }).escape(),
  body('parentCategory').optional({ nullable: true }).isMongoId(),
  runValidation,
];

module.exports = {
  runValidation,
  mongoIdParam,
  createProductValidation,
  updateProductValidation,
  listProductsValidation,
  createCategoryValidation,
  updateCategoryValidation,
};
