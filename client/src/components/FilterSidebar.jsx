const PRICE_PRESETS = [
  { label: 'Any price', min: '', max: '' },
  { label: 'Under ₹2,000', min: '', max: '2000' },
  { label: '₹2,000 – ₹10,000', min: '2000', max: '10000' },
  { label: 'Over ₹10,000', min: '10000', max: '' },
];

export default function FilterSidebar({
  categories,
  activeCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
}) {
  return (
    <aside className="filter-sidebar" aria-label="Filters">
      <section className="filter-section">
        <h3 className="filter-section__title">Index</h3>
        <ul className="filter-list">
          <li>
            <button
              className={`filter-list__item ${!activeCategory ? 'is-active' : ''}`}
              onClick={() => onCategoryChange('')}
            >
              All categories
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat._id}>
              <button
                className={`filter-list__item ${activeCategory === cat.slug ? 'is-active' : ''} ${
                  cat.parentCategory ? 'filter-list__item--child' : ''
                }`}
                onClick={() => onCategoryChange(cat.slug)}
              >
                {cat.name}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="filter-section">
        <h3 className="filter-section__title">Price</h3>
        <ul className="filter-list">
          {PRICE_PRESETS.map((preset) => {
            const isActive = priceRange.min === preset.min && priceRange.max === preset.max;
            return (
              <li key={preset.label}>
                <button
                  className={`filter-list__item ${isActive ? 'is-active' : ''}`}
                  onClick={() => onPriceChange({ min: preset.min, max: preset.max })}
                >
                  {preset.label}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );
}
