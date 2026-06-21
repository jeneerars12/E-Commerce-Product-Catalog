/**
 * Reusable, chainable query builder for search, filtering, sorting,
 * field-limiting and pagination. Keeps Mongoose query construction out of
 * the controllers/services so any future resource (products, categories,
 * orders, ...) can reuse the exact same logic.
 *
 * Usage:
 *   const features = new APIFeatures(Product.find(), req.query)
 *     .search()
 *     .filter();
 *   const total = await Product.countDocuments(features.query.getFilter());
 *   features.sort().limitFields().paginate();
 *   const docs = await features.query;
 */
class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  // Full-text search across the fields covered by the model's text index.
  search() {
    if (this.queryString.search) {
      this.query = this.query.find(
        { $text: { $search: this.queryString.search } },
        { score: { $meta: 'textScore' } }
      );
    }
    return this;
  }

  // Field-level filtering, e.g. ?price[gte]=100&price[lte]=500&brand=Sony
  filter() {
    const excludedFields = ['page', 'sort', 'limit', 'fields', 'search'];
    const queryObj = { ...this.queryString };
    excludedFields.forEach((field) => delete queryObj[field]);

    // gte / gt / lte / lt -> $gte / $gt / $lte / $lt
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      this.query = this.query.sort(this.queryString.sort.split(',').join(' '));
    } else if (this.queryString.search) {
      // Rank text-search results by relevance by default.
      this.query = this.query.sort({ score: { $meta: 'textScore' } });
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  limitFields() {
    if (this.queryString.fields) {
      this.query = this.query.select(this.queryString.fields.split(',').join(' '));
    } else {
      this.query = this.query.select('-__v');
    }
    return this;
  }

  // Capped, offset-based pagination. Capping `limit` protects the server
  // from accidental or abusive "give me everything" requests.
  paginate() {
    const page = Math.max(parseInt(this.queryString.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(this.queryString.limit, 10) || 20, 1), 100);
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    this.meta = { page, limit };
    return this;
  }
}

module.exports = APIFeatures;
