import './AppPagination.css';



function AppPagination({ currentPage, totalItems, itemsPerPage, setCurrentPage}) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startPage = Math.max(1, Math.min(currentPage - 1, totalPages - 2));
    const visiblePages = Array.from({ length: 3 }, (_, i) => startPage + i).filter(page => page <= totalPages);

    return (
        <div className="pagination">

            <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
            >
                &lt;&lt;
            </button>

            <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
            >
                &lt;
            </button>

            {visiblePages.map(page => (
                <button
                    className={"btn-" + (page === currentPage ? 'current' : 'notcurrent')}
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    disabled={page === currentPage}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
            >
                &gt;
            </button>

            <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
            >
                &gt;&gt;
            </button>
        </div>
    );
}

export default AppPagination;