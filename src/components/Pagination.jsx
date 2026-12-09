function Pagination({ currentPage, setCurrentPage, lang = 'en' }) {
  return (
    <div className="pagination_bar">
      <button
        type="button"
        className="page_btn"
        disabled={currentPage <= 1}
        onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
      >
        {lang === 'ar' ? 'السابق' : 'Previous'}
      </button>

      <span className="page_info">
        {lang === 'ar' ? `صفحة ${currentPage}` : `Page ${currentPage}`}
      </span>

      <button
        type="button"
        className="page_btn"
        onClick={() => setCurrentPage((prev) => prev + 1)}
      >
        {lang === 'ar' ? 'التالي' : 'Next'}
      </button>
    </div>
  );
}

export default Pagination;