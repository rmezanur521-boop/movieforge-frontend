import { ChevronLeft, ChevronRight, ChevronsLeft } from "lucide-react";

function getPageWindow(current) {
  const start = Math.max(0, current - 2);
  const pages = [];
  for (let p = start; p <= current + 2; p++) pages.push(p);
  return pages;
}

export default function Pagination({ page, onPageChange }) {
  const pages = getPageWindow(page);

  return (
    <div className="pagination">
      <button className="page-nav-btn" disabled={page === 0} onClick={() => onPageChange(0)}>
        <ChevronsLeft size={16} />
      </button>
      <button className="page-nav-btn" disabled={page === 0} onClick={() => onPageChange(page - 1)}>
        <ChevronLeft size={16} />
      </button>

      {pages[0] > 0 && <span className="page-ellipsis">...</span>}

      {pages.map((p) => (
        <button
          key={p}
          className={`page-number-btn ${p === page ? "active" : ""}`}
          onClick={() => onPageChange(p)}
        >
          {p + 1}
        </button>
      ))}

      <span className="page-ellipsis">...</span>

      <button className="page-nav-btn" onClick={() => onPageChange(page + 1)}>
        <ChevronRight size={16} />
      </button>
    </div>
  );
}