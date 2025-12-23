import React from 'react';
import { Pagination as BootstrapPagination } from 'react-bootstrap';

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
  size = 'md',
}) => {
  if (totalPages <= 1) return null;

  const items = [];
  
  // Always show first page
  items.push(
    <BootstrapPagination.First
      key="first"
      onClick={() => onPageChange(1)}
      disabled={currentPage === 1}
    />
  );
  
  items.push(
    <BootstrapPagination.Prev
      key="prev"
      onClick={() => onPageChange(currentPage - 1)}
      disabled={currentPage === 1}
    />
  );
  
  // Page numbers
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, currentPage + 2);
  
  if (currentPage <= 3) {
    endPage = Math.min(5, totalPages);
  }
  
  if (currentPage >= totalPages - 2) {
    startPage = Math.max(totalPages - 4, 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    items.push(
      <BootstrapPagination.Item
        key={i}
        active={i === currentPage}
        onClick={() => onPageChange(i)}
      >
        {i}
      </BootstrapPagination.Item>
    );
  }
  
  items.push(
    <BootstrapPagination.Next
      key="next"
      onClick={() => onPageChange(currentPage + 1)}
      disabled={currentPage === totalPages}
    />
  );
  
  items.push(
    <BootstrapPagination.Last
      key="last"
      onClick={() => onPageChange(totalPages)}
      disabled={currentPage === totalPages}
    />
  );
  
  return (
    <BootstrapPagination className={className} size={size}>
      {items}
    </BootstrapPagination>
  );
};