import React from 'react';

const WINDOW = 3;

function getPages(current, total) {
  if (total <= WINDOW) return Array.from({ length: total }, (_, i) => i + 1);

  const start = Math.max(1, Math.min(current - 1, total - WINDOW + 1));
  const end = start + WINDOW - 1;

  const pages = [];
  if (start > 1) pages.push('…');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total) pages.push('…');
  return pages;
}

export default function Pagination({ page, totalPages, onChange }) {
  const pages = getPages(page, totalPages);
  const go = (p) => {
    if (p >= 1 && p <= totalPages && p !== page) onChange(p);
  };

  return (
    <nav className="pager" aria-label="Projects pagination">
      <button
        type="button"
        className="pager__arrow"
        onClick={() => go(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`dots-${i}`} className="pager__dots" aria-hidden="true">···</span>
        ) : (
          <button
            type="button"
            key={p}
            className={`pager__page ${p === page ? 'is-active' : ''}`}
            onClick={() => go(p)}
            aria-label={`Page ${p}`}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}

      <button
        type="button"
        className="pager__arrow"
        onClick={() => go(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </nav>
  );
}