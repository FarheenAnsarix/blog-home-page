import React from "react";

export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;

  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <nav className="pagination fade-in" aria-label="Pagination">
      <button
        className="page-btn"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
      >
        ‹ Prev
      </button>

      <ul className="page-list">
        {pages.map((p) => (
          <li key={p}>
            <button
              className={`page-num ${p === current ? "active" : ""}`}
              onClick={() => onChange(p)}
              aria-current={p === current ? "page" : undefined}
            >
              {p}
            </button>
          </li>
        ))}
      </ul>

      <button
        className="page-btn"
        disabled={current === total}
        onClick={() => onChange(current + 1)}
      >
        Next ›
      </button>
    </nav>
  );
}
