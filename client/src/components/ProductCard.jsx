const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export default function ProductCard({ product, index }) {
  const hasDiscount = product.discountPrice != null && product.discountPrice < product.price;
  const stockState = product.stock === 0 ? 'out' : product.stock <= 10 ? 'low' : 'in';
  const stockLabel = { out: 'Out of stock', low: `Only ${product.stock} left`, in: 'In stock' }[stockState];

  return (
    <article className="product-card">
      <div className="product-card__index">No. {String(index).padStart(3, '0')}</div>

      <div className="product-card__media">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        ) : (
          <div className="product-card__placeholder" aria-hidden="true">
            {product.name.slice(0, 1)}
          </div>
        )}
      </div>

      <div className="product-card__body">
        <div className="product-card__brand">{product.brand || product.category?.name}</div>
        <h3 className="product-card__name">{product.name}</h3>

        <div className="product-card__price">
          {hasDiscount && <span className="product-card__price--was">{currency.format(product.price)}</span>}
          <span className="product-card__price--now">
            {currency.format(hasDiscount ? product.discountPrice : product.price)}
          </span>
        </div>

        <div className={`product-card__stock product-card__stock--${stockState}`}>
          <span className="product-card__stock-dot" />
          {stockLabel}
        </div>

        <div className="product-card__sku">SKU {product.sku}</div>
      </div>
    </article>
  );
}
