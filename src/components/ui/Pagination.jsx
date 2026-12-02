import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Pagination.css';

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  prevLabel = 'Prev',
  nextLabel = 'Next'
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav className="ui-pagination" aria-label="Pagination">
      <button
        type="button"
        className="ui-pagination__btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label={prevLabel}
      >
        <ChevronLeft size={16} />
        <span>{prevLabel}</span>
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className={`ui-pagination__btn ${
            currentPage === page ? 'ui-pagination__btn--active' : ''
          }`}
          onClick={() => onPageChange(page)}
          aria-current={currentPage === page ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        className="ui-pagination__btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label={nextLabel}
      >
        <span>{nextLabel}</span>
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}
