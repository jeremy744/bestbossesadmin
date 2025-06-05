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
import { useState } from "react";
import BossDetailsModal from "./SideModal";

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
  font-family: 'Urbanist';
`;

const StyledTableCell = styled(TableCell)`
  font-size: 14px;
  color: #222;
  border-bottom: 1px solid #f0f0f0;
  font-family: 'Urbanist';
`;

const NameCell = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 500;
  font-family: 'Urbanist';
`;

const ViewButton = styled(Button)`
  border-radius: 24px !important;
  border: 1.5px solid #12188a !important;
  color: #12188a !important;
  padding: 4px 18px !important;
  text-transform: none !important;
  font-weight: 500;
  font-size: 12px;
  font-family: 'Urbanist';
  background-color: #EDEEFF !important;
`;

const BossesTable = ({ data, authToken }) => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedBoss, setSelectedBoss] = useState(null)

  const handleViewDetails = (boss) => {
    const bossWithDetails = {
      ...boss,
      _id: boss._id,
      bossName: boss.bossName,
      email: boss.email,
      companyName: boss.companyName,
      industry: boss.industry,
      function: boss.function,
      profilePicture: boss.profilePicture,
      profileUrl: boss.profileUrl
    };

    console.log('Boss details with ID:', bossWithDetails);
    setSelectedBoss(bossWithDetails);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  return (
    <>
      <StyledTableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <HeaderCell>Boss Name</HeaderCell>
              <HeaderCell>Email</HeaderCell>
              <HeaderCell>Company</HeaderCell>
              <HeaderCell>Industry</HeaderCell>
              <HeaderCell>Recommendation</HeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((boss, index) => (
              <TableRow key={boss._id}>
                <StyledTableCell>
                  <NameCell>
                    <Avatar src={boss.profilePicture} alt={boss.bossName} />
                    {boss.bossName}
                  </NameCell>
                </StyledTableCell>
                <StyledTableCell>{boss.email}</StyledTableCell>
                <StyledTableCell>{boss.companyName}</StyledTableCell>
                <StyledTableCell>{boss.industry}</StyledTableCell>
                <StyledTableCell>
                  <ViewButton onClick={() => handleViewDetails(boss)}>
                    View Details
                  </ViewButton>
                </StyledTableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StyledTableContainer>

      {selectedBoss && (
        <BossDetailsModal
          open={openModal}
          onClose={handleCloseModal}
          bossDetails={selectedBoss}
          authToken={authToken}
        />
      )}

    </>
  );
};

export default BossesTable;
