import React from 'react';
import { Modal, Box, Typography, Button, CircularProgress } from '@mui/material';
import styled from 'styled-components';
import ButtonComponent from '../buttton';

const ModalContainer = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  background: #FFF;
  border-radius: 20px;
  padding: 32px 40px;
  text-align: center;
`;

const CloseIcon = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  cursor: pointer;
`;

const IconWrapper = styled.div`
  width: 64px;
  height: 64px;
  background: #12188A;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
`;

const DeleteButton = styled(Button)`
  && {
    background-color: #CC0000;
    color: white;
    width: 100%;
    padding: 12px;
    border-radius: 8px;
    text-transform: none;
    font-family: 'Urbanist', sans-serif;
    margin-top: 24px;

    &:hover {
      background-color: #b30000;
    }
  }
`;

const DeleteBossModal = ({ open, onClose, onDelete, isDeleting, error }) => {
  return (
    <Modal open={open} onClose={onClose}>
      <ModalContainer>
        <CloseIcon onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6l12 12" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </CloseIcon>
        
        <IconWrapper>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M24 8L8 24M8 8l16 16" stroke="#FFF" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </IconWrapper>

        <Typography
          variant="h5"
          sx={{
            fontSize: '24px',
            fontWeight: 600,
            marginBottom: '16px',
            fontFamily: 'Urbanist, sans-serif'
          }}
        >
          Are You Sure You Want to Delete This Boss?
        </Typography>

        <Typography
          sx={{
            color: '#666666',
            fontSize: '14px',
            lineHeight: '20px',
            fontFamily: 'Urbanist, sans-serif'
          }}
        >
          This will permanently remove the boss and all associated recommendations from the platform. 
          This action cannot be undone.
        </Typography>

        {error && (
          <Typography
            sx={{
              color: '#CC0000',
              fontSize: '14px',
              marginTop: '12px',
              fontFamily: 'Urbanist, sans-serif'
            }}
          >
            {error}
          </Typography>
        )}

        <DeleteButton
          onClick={onDelete}
          disabled={isDeleting}
        >
          {isDeleting ? (
            <>
              <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
              Deleting...
            </>
          ) : (
            "Delete Boss"
          )}
        </DeleteButton>
      </ModalContainer>
    </Modal>
  );
};

export default DeleteBossModal;