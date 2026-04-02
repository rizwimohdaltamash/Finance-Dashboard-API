const Pagination = ({ page, limit, total, onPageChange }) => {
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const pages = [];
  const maxPagesToShow = 5;

  let startPage = Math.max(1, page - Math.floor(maxPagesToShow / 2));
  let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

  if (endPage - startPage + 1 < maxPagesToShow) {
    startPage = Math.max(1, endPage - maxPagesToShow + 1);
  }

  if (startPage > 1) {
    pages.push(1);
    if (startPage > 2) pages.push("...");
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) pages.push("...");
    pages.push(totalPages);
  }

  return (
    <div className="flex items-center justify-between mt-8">
      <p className="text-gray-600">
        Showing <span className="font-semibold">{(page - 1) * limit + 1}</span>{" "}
        to <span className="font-semibold">{Math.min(page * limit, total)}</span>{" "}
        of <span className="font-semibold">{total}</span> results
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="px-3 py-2 bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded hover:bg-gray-300"
        >
          ← Previous
        </button>

        {pages.map((p, idx) =>
          p === "..." ? (
            <span key={idx} className="px-3 py-2">
              {p}
            </span>
          ) : (
            <button
              key={idx}
              onClick={() => onPageChange(p)}
              className={`px-3 py-2 rounded transition-colors ${
                p === page
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="px-3 py-2 bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded hover:bg-gray-300"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default Pagination;
