import React from "react";
import {
  Ellipsis,
  PaginationButton,
  PaginationWrapper,
} from "./bioMedicalWasteStyle";

const veryFirstSvg = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.726 12L12.666 11.06L9.61268 8L12.666 4.94L11.726 4L7.72602 8L11.726 12Z"
      fill="#333333"
    />
    <path
      d="M7.33344 12L8.27344 11.06L5.2201 8L8.27344 4.94L7.33344 4L3.33344 8L7.33344 12Z"
      fill="#333333"
    />
  </svg>
);

const veryLastSvg = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.27398 4L3.33398 4.94L6.38732 8L3.33398 11.06L4.27398 12L8.27398 8L4.27398 4Z"
      fill="black"
    />
    <path
      d="M8.66656 4L7.72656 4.94L10.7799 8L7.72656 11.06L8.66656 12L12.6666 8L8.66656 4Z"
      fill="black"
    />
  </svg>
);

const nextSvg = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.94 4L6 4.94L9.05333 8L6 11.06L6.94 12L10.94 8L6.94 4Z"
      fill="black"
    />
  </svg>
);

const prevSvg = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.06 12L11 11.06L7.94667 8L11 4.94L10.06 4L6.06 8L10.06 12Z"
      fill="black"
    />
  </svg>
);
const TablePagination = ({ currentPage, totalPages, handlePageChange }) => {
  const renderPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 3;

    if (totalPages <= maxPagesToShow + 2) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage > 2) {
        pages.push(1);
        if (currentPage > 3) pages.push("...");
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages.map((page, index) =>
      typeof page === "number" ? (
        <PaginationButton
          key={index}
          onClick={() => handlePageChange(page)}
          active={currentPage === page}
        >
          {page}
        </PaginationButton>
      ) : (
        <Ellipsis key={index}>...</Ellipsis>
      )
    );
  };

  return (
    <PaginationWrapper>
      {currentPage === 1 ? null : (
        <>
          {" "}
          <PaginationButton
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
          >
            {veryFirstSvg}
          </PaginationButton>
          <PaginationButton
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            {prevSvg}
          </PaginationButton>
        </>
      )}

      {renderPageNumbers()}
      {currentPage === totalPages ? null : (
        <>
          <PaginationButton
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            {nextSvg}
          </PaginationButton>
          <PaginationButton
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
          >
            {veryLastSvg}
          </PaginationButton>
        </>
      )}
    </PaginationWrapper>
  );
};

export default TablePagination;
