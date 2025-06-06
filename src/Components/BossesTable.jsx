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
} from "@mui/material";

const StyledTableContainer = styled(TableContainer)`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  margin: 24px auto;
  max-width: 1100px;
`;

const HeaderCell = styled(TableCell)`
  font-weight: 600;
  color: #333;
  font-size: 14px;
  background: #f8f8f8;
  border-bottom: 1px solid #e0e0e0;
  font-family: "Urbanist";
`;

const StyledTableCell = styled(TableCell)`
  font-size: 14px;
  color: #222;
  border-bottom: 1px solid #f0f0f0;
  font-family: "Urbanist";
`;

const NameCell = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 500;
  font-family: "Urbanist";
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
`;

const BossesTable = ({ data, columns, onActionClick, showAvatar = false, avatarField = "", nameField = "", actionLabel = "" }) => {
  return (
    <StyledTableContainer component={Paper}>
      <Table>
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
                  {column.key === "action" ? (
                    <ActionButton
                      variant={actionLabel === "Delete" ? "delete" : "view"}
                      onClick={() => onActionClick(item)}
                    >
                      {actionLabel}
                    </ActionButton>
                  ) : column.key === nameField && showAvatar ? (
                    <NameCell>
                      <Avatar
                        src={item[avatarField] || "/assets/boss1.svg"}
                        alt={item[nameField]}
                      />
                      {item[column.key]}
                    </NameCell>
                  ) : (
                    item[column.key]
                  )}
                </StyledTableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
};

export default BossesTable;
