import React, { useState, useEffect } from "react";
import { Table, TableBody } from "@mui/material";
import { StyledTableContainer, StyledPaper } from "../Table/StyledTable";
import BossTableHeader from "./BossTableHeader";
import BossTableRow from "./BossTableRow";
import { styled } from '@mui/material/styles';

const CustomPagination = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  padding: '16px 0',
  borderTop: '1px solid #E2E8F0',
});

const PageButton = styled('button')(({ active }) => ({
  width: '32px',
  height: '32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: active ? 'none' : '1px solid #E2E8F0',
  borderRadius: '6px',
  backgroundColor: active ? '#12188A' : '#FFFFFF',
  color: active ? '#FFFFFF' : '#64748B',
  fontSize: '14px',
  fontWeight: '500',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: active ? '#12188A' : '#F8FAFC',
  },
  '&:disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  }
}));

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) return -1;
  if (b[orderBy] > a[orderBy]) return 1;
  return 0;
}

function getComparator(order, orderBy) {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

function stableSort(array, comparator) {
  const stabilizedThis = array?.map((el, index) => [el, index]);
  stabilizedThis?.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  return stabilizedThis?.map((el) => el[0]);
}

const EnhancedTable = ({ data, setData, setReloadData }) => {
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("bossName");
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(10);

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleChangePage = (newPage) => {
    setPage(newPage);
  };

  const generatePageNumbers = () => {
    const totalPages = Math.ceil(data.length / rowsPerPage);
    const current = page;
    const pages = [];
    
    if (totalPages <= 7) {
      for (let i = 0; i < totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (current <= 3) {
        for (let i = 0; i < 5; i++) {
          pages.push(i);
        }
        pages.push(-1); // Separator
        pages.push(totalPages - 1);
      } else if (current >= totalPages - 4) {
        pages.push(0);
        pages.push(-1);
        for (let i = totalPages - 5; i < totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(0);
        pages.push(-1);
        for (let i = current - 1; i <= current + 1; i++) {
          pages.push(i);
        }
        pages.push(-1);
        pages.push(totalPages - 1);
      }
    }
    return pages;
  };

  const handleView = (id) => {
    // Handle view action
    console.log("View boss:", id);
  };

  return (
    <StyledPaper>
      <StyledTableContainer>
        <Table aria-labelledby="tableTitle" size="medium">
          <BossTableHeader
            order={order}
            orderBy={orderBy}
            onRequestSort={handleRequestSort}
          />
          <TableBody>
            {stableSort(data, getComparator(order, orderBy))
              ?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              ?.map((row, index) => (
                <BossTableRow
                  key={`${row?._id}-${index}`}
                  row={row}
                  onView={handleView}
                />
              ))}
            {data.length === 0 && (
              <tr>
                <td 
                  colSpan={7} 
                  style={{ 
                    textAlign: 'center', 
                    padding: '24px',
                    color: '#64748B',
                    fontSize: '14px'
                  }}
                >
                  No bosses found
                </td>
              </tr>
            )}
          </TableBody>
        </Table>
      </StyledTableContainer>
      
      <CustomPagination>
        <PageButton 
          onClick={() => handleChangePage(page - 1)}
          disabled={page === 0}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </PageButton>

        {generatePageNumbers().map((pageNum, index) => (
          pageNum === -1 ? (
            <span key={`separator-${index}`} style={{ color: '#64748B' }}>...</span>
          ) : (
            <PageButton
              key={pageNum}
              active={page === pageNum}
              onClick={() => handleChangePage(pageNum)}
            >
              {pageNum + 1}
            </PageButton>
          )
        ))}

        <PageButton 
          onClick={() => handleChangePage(page + 1)}
          disabled={page >= Math.ceil(data.length / rowsPerPage) - 1}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </PageButton>
      </CustomPagination>
    </StyledPaper>
  );
};

export default EnhancedTable;