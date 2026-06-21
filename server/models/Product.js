const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [150, 'Product name cannot exceed 150 characters'],
    },
    slug: {
      type: String,
      unique: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true,
      maxlength: [3000, 'Description cannot exceed 3000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative'],
    },
    discountPrice: {
      type: Number,
      min: [0, 'Discount price cannot be negative'],
      validate: {
        validator: function isLowerThanPrice(value) {
          return value == null || value < this.price;
        },
        message: 'Discount price must be lower than the regular price',
      },
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Product must belong to a category'],
      index: true,
    },
    brand: {
      type: String,
      trim: true,
      index: true,
    },
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    stock: {
      type: Number,
      required: true,
      min: [0, 'Stock cannot be negative'],
      default: 0,
    },
    images: {
      type: [String],
      default: [],
    },
    // Free-form spec sheet (color, size, material, ...) kept flexible on
    // purpose: every category has different attributes and we don't want
    // a schema migration every time a new product type is added.
    attributes: {
      type: Map,
      of: String,
      default: {},
    },
    tags: {
      type: [String],
      default: [],
      index: true,
    },
    ratingsAverage: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
      set: (val) => Math.round(val * 10) / 10,
    },
    ratingsCount: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true }
);

productSchema.pre('validate', function generateSlug(next) {
  if (this.name) {
    this.slug = `${slugify(this.name, { lower: true, strict: true })}-${this.sku ? this.sku.toLowerCase() : Date.now()}`;
  }
  next();
});

// --- Indexing strategy -----------------------------------------------------
// 1. Weighted text index powers the free-text "search" feature.
productSchema.index(
  { name: 'text', description: 'text', tags: 'text', brand: 'text' },
  { weights: { name: 5, brand: 3, tags: 2, description: 1 }, name: 'ProductTextIndex' }
);
// 2. Compound index supports the most common catalog query shape:
//    "active products in category X, sorted/filtered by price".
productSchema.index({ category: 1, isActive: 1, price: 1 });
// 3. Standalone price index for plain price-range filtering/sorting.
productSchema.index({ price: 1 });
// 4. createdAt index supports the default "-createdAt" sort without a
//    full collection scan on large catalogs.
productSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Product', productSchema);
