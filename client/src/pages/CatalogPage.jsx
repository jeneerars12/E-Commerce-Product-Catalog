import { useMemo, useState } from 'react';
import SearchBar from '../components/SearchBar';
import FilterSidebar from '../components/FilterSidebar';
import SortSelect from '../components/SortSelect';
import ProductGrid from '../components/ProductGrid';
import Pagination from '../components/Pagination';
import useProducts from '../hooks/useProducts';
import useCategories from '../hooks/useCategories';
import useDebouncedValue from '../hooks/useDebouncedValue';

const LIMIT = 12;

export default function CatalogPage() {
  const { categories } = useCategories();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sort, setSort] = useState('-createdAt');
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(search, 350);

  const queryParams = useMemo(() => {
    const params = { page, limit: LIMIT, sort };
    if (debouncedSearch) params.search = debouncedSearch;
    if (category) params.category = category;
    if (priceRange.min) params['price[gte]'] = priceRange.min;
    if (priceRange.max) params['price[lte]'] = priceRange.max;
    return params;
  }, [page, sort, debouncedSearch, category, priceRange]);

  const { products, pagination, status, error } = useProducts(queryParams);

  // Any filter change resets pagination back to page 1.
  const handleFilterChange = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  const startIndex = pagination ? (pagination.page - 1) * pagination.limit + 1 : 1;

  return (
    <div className="catalog">
      <header className="catalog__header">
        <div className="catalog__brand">
          <span className="catalog__brand-mark" aria-hidden="true">
            ⌗
          </span>
          <div>
            <h1 className="catalog__title">Catalog Index</h1>
            <p className="catalog__subtitle">Browse, search and filter the full product ledger</p>
          </div>
        </div>
        <SearchBar value={search} onChange={handleFilterChange(setSearch)} />
      </header>

      <div className="catalog__layout">
        <FilterSidebar
          categories={categories}
          activeCategory={category}
          onCategoryChange={handleFilterChange(setCategory)}
          priceRange={priceRange}
          onPriceChange={handleFilterChange(setPriceRange)}
        />

        <main className="catalog__main">
          <div className="catalog__toolbar">
            <span className="catalog__count">
              {status === 'success' && pagination ? `${pagination.total} entries` : '—'}
            </span>
            <SortSelect value={sort} onChange={handleFilterChange(setSort)} />
          </div>

          {status === 'loading' && <div className="catalog__status">Loading catalog…</div>}
          {status === 'error' && <div className="catalog__status catalog__status--error">{error}</div>}
          {status === 'success' && (
            <>
              <ProductGrid products={products} startIndex={startIndex} />
              <Pagination pagination={pagination} onPageChange={setPage} />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
