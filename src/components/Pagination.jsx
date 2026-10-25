import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Reusable Pagination Component
 * Demonstrates:
 * - Numbered pagination controls and data windowing / slicing
 * - Items-per-page dynamic adjustment
 * - Accessible aria-labels and disabled button boundaries
 * - Responsive glassmorphic layout
 */
export function Pagination({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 4,
  onPageChange,
  onItemsPerPageChange,
  itemsPerPageOptions = [4, 8, 12]
}) {
  if (totalItems === 0) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  // Generate page numbers
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div
      aria-label="Pagination Navigation"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        marginTop: '2.5rem',
        padding: '1rem 1.25rem',
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        borderRadius: 'var(--radius-lg)',
        backdropFilter: 'blur(10px)'
      }}
    >
      {/* Items count summary */}
      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        Showing <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{startItem}</span> -{' '}
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{endItem}</span> of{' '}
        <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{totalItems}</span> items
      </div>

      {/* Page navigation controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="Previous Page"
          className="btn btn-secondary"
          style={{
            padding: '0.4rem 0.75rem',
            fontSize: '0.85rem',
            opacity: currentPage <= 1 ? 0.4 : 1,
            cursor: currentPage <= 1 ? 'not-allowed' : 'pointer'
          }}
        >
          <ChevronLeft size={16} />
          <span>Prev</span>
        </button>

        {pageNumbers.map((page) => {
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={`Go to page ${page}`}
              className={`btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
              style={{
                width: '36px',
                height: '36px',
                padding: 0,
                fontSize: '0.85rem',
                fontWeight: isActive ? 700 : 500,
                boxShadow: isActive ? '0 0 12px rgba(59, 130, 246, 0.4)' : 'none'
              }}
            >
              {page}
            </button>
          );
        })}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label="Next Page"
          className="btn btn-secondary"
          style={{
            padding: '0.4rem 0.75rem',
            fontSize: '0.85rem',
            opacity: currentPage >= totalPages ? 0.4 : 1,
            cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer'
          }}
        >
          <span>Next</span>
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Items per page selector */}
      {onItemsPerPageChange && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Per page:</span>
          <select
            value={itemsPerPage}
            onChange={(e) => {
              onItemsPerPageChange(Number(e.target.value));
              onPageChange(1);
            }}
            aria-label="Items per page"
            style={{
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--glass-border)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.35rem 0.65rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            {itemsPerPageOptions.map((opt) => (
              <option key={opt} value={opt} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
