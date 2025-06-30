import React from "react";
import styled from "styled-components";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Button,
  Paper,
  useMediaQuery,
  useTheme,
  Box,
} from "@mui/material";

const StyledTableContainer = styled(TableContainer)`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  margin: 0;
  width: 100%;
  max-width: 100%;

  @media (max-width: 768px) {
    margin: 0;
    border-radius: 8px;
  }
`;

// Add this new styled component for the card container
const TableCard = styled(Box)`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  padding: 16px;
  margin-bottom: 24px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto 24px;
`;

const HeaderCell = styled(TableCell)`
  font-weight: 600;
  color: #333;
  font-size: 14px;
  background: #f8f8f8;
  border-bottom: 1px solid #e0e0e0;
  font-family: "Urbanist";
  white-space: nowrap;
  padding: 12px 16px;

  @media (max-width: 600px) {
    font-size: 12px;
    padding: 8px;
  }
`;

const StyledTableCell = styled(TableCell)`
  font-size: 14px;
  color: #222;
  border-bottom: 1px solid #f0f0f0;
  font-family: "Urbanist";
  padding: 12px 16px;

  @media (max-width: 600px) {
    font-size: 12px;
    padding: 8px;
  }
`;

const NameCell = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 500;
  font-family: "Urbanist";

  @media (max-width: 600px) {
    gap: 8px;
  }
`;

const StyledAvatar = styled(Avatar)`
  @media (max-width: 600px) {
    width: 24px !important;
    height: 24px !important;
  }
`;

const ActionButton = styled(Button)`
  border-radius: 24px !important;
  padding: 4px 18px !important;
  text-transform: none !important;
  font-weight: 500;
  font-size: 12px;
  font-family: "Urbanist";
  ${({ variant }) =>
    variant === "delete"
      ? `
    border: 1.5px solid #DC2626 !important;
    color: #DC2626 !important;
    background-color: #FEE2E2 !important;
  `
      : `
    border: 1.5px solid #12188a !important;
    color: #12188a !important;
    background-color: #EDEEFF !important;
  `}

  @media (max-width: 600px) {
    padding: 2px 12px !important;
    font-size: 11px;
  }
`;

const ResponsiveTable = styled(Table)`
  @media (max-width: 480px) {
    display: block;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    &::-webkit-scrollbar {
      height: 4px;
    }
    &::-webkit-scrollbar-track {
      background: #f1f1f1;
    }
    &::-webkit-scrollbar-thumb {
      background: #888;
      border-radius: 4px;
    }
  }
`;

const BossesTable = ({
  data,
  columns,
  onActionClick,
  showAvatar = false,
  avatarField = "",
  nameField = "",
  actionLabel = "",
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const renderCell = (item, column) => {
    if (column.renderer) {
      return column.renderer(item[column.key], item);
    }

    if (column.key === "action") {
      return (
        <ActionButton
          variant={actionLabel === "Delete" ? "delete" : "view"}
          onClick={() => onActionClick(item)}
        >
          {actionLabel}
        </ActionButton>
      );
    }

    if (column.key === nameField && showAvatar) {
      return (
        <NameCell>
          <StyledAvatar
            src={item[avatarField] || "/assets/boss1.svg"}
            alt={item[nameField]}
          />
          {item[column.key]}
        </NameCell>
      );
    }

    return item[column.key];
  };

  return (
    <TableCard>
    <StyledTableContainer component={Paper}>
      <ResponsiveTable>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <HeaderCell key={column.key}>{column.label}</HeaderCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item, rowIndex) => (
            <TableRow key={item._id || rowIndex}>
              {columns.map((column) => (
                <StyledTableCell key={column.key}>
                  {renderCell(item, column)}
                </StyledTableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </ResponsiveTable>
    </StyledTableContainer>
    </TableCard>
  );
};

export default BossesTable;
