// ConfirmRejectModal.jsx
import React from 'react';
import { Dialog, IconButton, Typography, DialogContent } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import styled from 'styled-components';
import ButtonComponent from '../buttton'; // make sure the path is correct

const StyledDialog = styled(Dialog)`
  .MuiDialog-paper {
    padding: 24px;
    border-radius: 16px;
    max-width: 420px;
    width: 100%;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

const Title = styled(Typography)`
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin-bottom: 12px;
  font-family: 'Urbanist';
`;

const Description = styled(Typography)`
  font-size: 14px;
  color: #666;
  margin-bottom: 24px;
  line-height: 1.5;
  font-family: 'Urbanist';
`;

const ConfirmRejectModal = ({ open, onClose, onConfirm, loader }) => {
  return (
    <StyledDialog open={open} onClose={onClose}>
      <IconButton
        onClick={onClose}
        style={{ position: 'absolute', top: 12, right: 12 }}
        size="small"
      >
        <CloseIcon />
      </IconButton>
      <DialogContent>
        <Title>Are You Sure You Want to Reject This Recommendation?</Title>
        <Description>
          This action will permanently remove the recommendation from the platform. The employee will be notified of the rejection.
        </Description>

        <ButtonComponent
          name="Reject"
          onClick={onConfirm}
          loader={loader}
          loaderColor="#CC0000"
          styles={{
            backgroundColor: "white",
            color: "#CC0000",
            border: "1px solid #CC0000",
            fontWeight: 500,
            fontSize: "14px",
          }}
        />
      </DialogContent>
    </StyledDialog>
  );
};

export default ConfirmRejectModal;
