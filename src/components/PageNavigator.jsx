import React from 'react';

export default function PageNavigator({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="flex items-center gap-3 justify-center mt-6">
      <button
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
        className="px-3 py-1 rounded border border-gray-600 hover:bg-gray-700 disabled:opacity-50 text-gray-100"
      >
        Prev
      </button>

      <div className="text-gray-100">
        Page <strong>{currentPage}</strong> of {totalPages}
      </div>

      <button
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        disabled={currentPage === totalPages}
        className="px-3 py-1 rounded border border-gray-600 hover:bg-gray-700 disabled:opacity-50 text-gray-100"
      >
        Next
      </button>
    </div>
  );
}
