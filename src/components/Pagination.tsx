import React from 'react';

interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ totalItems, itemsPerPage, currentPage, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handlePageClick = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <nav aria-label="Pagination Navigation">
      <ul className="flex justify-center">
        <li>
          <button
            aria-label="Previous Page"
            onClick={() => handlePageClick(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-2 border rounded-l hover:bg-gray-200"
          >
            &laquo;
          </button>
        </li>
        {[...Array(totalPages)].map((_, index) => (
          <li key={index}>
            <button
              aria-current={currentPage === index + 1 ? 'page' : undefined}
              onClick={() => handlePageClick(index + 1)}
              className={`px-3 py-2 border hover:bg-gray-200 ${currentPage === index + 1 ? 'bg-blue-500 text-white' : ''}`}
            >
              {index + 1}
            </button>
          </li>
        ))}
        <li>
          <button
            aria-label="Next Page"
            onClick={() => handlePageClick(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-2 border rounded-r hover:bg-gray-200"
          >
            &raquo;
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
