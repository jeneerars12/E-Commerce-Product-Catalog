import ProductCard from './ProductCard';

export default function ProductGrid({ products, startIndex }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state__title">No entries match this filter.</p>
        <p className="empty-state__hint">Try widening the price range or clearing the search.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product, i) => (
        <ProductCard key={product._id} product={product} index={startIndex + i} />
      ))}
    </div>
  );
}
