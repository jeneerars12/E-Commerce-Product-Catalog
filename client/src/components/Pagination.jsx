export default function Pagination({ pagination, onPageChange }) {
  if (!pagination) return null;
  const { page, totalPages, total, hasPrevPage, hasNextPage } = pagination;

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        className="pagination__btn"
        onClick={() => onPageChange(page - 1)}
        disabled={!hasPrevPage}
      >
        ← Prev
      </button>

      <span className="pagination__note">
        Page {page} of {totalPages} · {total} {total === 1 ? 'item' : 'items'}
      </span>

      <button
        className="pagination__btn"
        onClick={() => onPageChange(page + 1)}
        disabled={!hasNextPage}
      >
        Next →
      </button>
    </nav>
  );
}
