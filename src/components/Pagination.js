import React from 'react';

// Pagination component 
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  // If there's only 1 page or none, do not display pagination controls
  if (totalPages <= 1) return null;

  // Generate an array of page numbers (e.g. [1, 2, 3])
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      {/* Previous button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-muted hover:text-charcoal hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150"
      >
        ‹
      </button>

      {/* Page numbers */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium transition duration-150 ${
            currentPage === page
              ? 'bg-primary text-white shadow-sm'
              : 'border border-gray-200 bg-white text-muted hover:text-charcoal hover:bg-gray-50'
          }`}
        >
          {page}
        </button>
      ))}

      {/* Next button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-muted hover:text-charcoal hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150"
      >
        ›
      </button>
    </div>
  );
}
