import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import styled from "styled-components";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

const PaginationButton = styled(Button)`
  min-width: 32px;
  height: 32px;
  margin: 0 6px;
  border-radius: 8px;
  border: 1px solid var(--Button-Blue, #12188a);
  color: ${(props) => (props.active ? "#12188a" : "#12188a")};
  background-color: ${(props) => (props.active ? "transparent" : "transparent")};

  &:hover {
    background-color: ${(props) => (props.active ? "transparent" : "#f0f0f0")};
  }
`;

const NextButton = styled(Button)`
  min-width: 32px;
  height: 32px;
  margin-left: 6px;
  border-radius: 50%;
  color: #12188a;
  border: 1px solid #12188a;

  &:hover {
    background-color: #f0f0f0;
  }
`;

const Pagination = ({ data, setPageData }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const totalPages = Math.ceil(data.length / rowsPerPage);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    const startIndex = (page - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    setPageData(data.slice(startIndex, endIndex));
  };

  return (
    <Box display="flex" justifyContent="center" mt={2} mb={2}>
      <button
        style={{
          display: "flex",
          alignItems: "center",
          border: "none",
          background: "none",
          cursor: currentPage === 1 ? "not-allowed" : "pointer",
          opacity: currentPage === 1 ? 0.5 : 1,
        }}
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          style={{ transform: "rotate(180deg)" }}
        >
          <rect width="32" height="32" rx="8" fill="#12188a" />
          <path
            d="M12 20.59L16.58 16L12 11.41L13.41 10L19.41 16L13.41 22L12 20.59Z"
            fill="white"
          />
        </svg>
      </button>
      {[...Array(totalPages)].map((_, index) => (
        <PaginationButton
          key={index}
          active={currentPage === index + 1}
          onClick={() => handlePageChange(index + 1)}
        >
          {index + 1}
        </PaginationButton>
      ))}
      <button
        style={{
          display: "flex",
          alignItems: "center",
          border: "none",
          background: "none",
          cursor:
            currentPage === totalPages ? "not-allowed" : "pointer",
          opacity: currentPage === totalPages ? 0.5 : 1,
        }}
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#12188A" />
          <path d="M12 20.59L16.58 16L12 11.41L13.41 10L19.41 16L13.41 22L12 20.59Z" fill="white" />
        </svg>
      </button>
    </Box>
  );
};

export default Pagination;
