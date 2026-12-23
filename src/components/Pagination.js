function Pagination({ page, total, onChange }) {
  return (
    <div className="d-flex justify-content-end align-items-center gap-2">
      <button className="btn btn-sm btn-outline-secondary" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      <span>Page {page} of {total}</span>
      <button className="btn btn-sm btn-outline-secondary" disabled={page === total} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </div>
  );
}

export default Pagination;