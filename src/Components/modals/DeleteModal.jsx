import React from 'react';
import { Modal, Box, Typography, Button, CircularProgress } from '@mui/material';
import styled from 'styled-components';
import CloseIcon from '@mui/icons-material/Close';

const ModalContainer = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(420px, 90%);
  background: #fff;
  border-radius: 20px;
  padding: clamp(20px, 4vw, 32px) clamp(24px, 5vw, 40px);
  text-align: center;
  font-family: 'Urbanist';

  @media (max-width: 480px) {
    width: 95%;
    max-height: 90vh;
    overflow-y: auto;
  }
`;

const Title = styled(Typography)`
  font-size: clamp(18px, 3vw, 24px);
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: clamp(12px, 2vw, 16px);
  font-family: 'Urbanist';
  line-height: 1.3;
`;

const Description = styled(Typography)`
  font-size: clamp(14px, 2vw, 16px);
  color: #666666;
  margin-bottom: clamp(20px, 3vw, 24px);
  font-family: 'Urbanist';
  line-height: 1.5;
`;

const ButtonContainer = styled(Box)`
  display: flex;
  gap: clamp(8px, 2vw, 16px);
  justify-content: center;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const CancelButton = styled(Button)`
  && {
    font-family: 'Urbanist';
    font-size: clamp(14px, 2vw, 16px);
    padding: 8px clamp(16px, 3vw, 24px);
    border-radius: 8px;
    text-transform: none;
    font-weight: 500;
    color: #1a1a1a;
    border: 1px solid #e0e0e0;
    min-width: 120px;

    &:hover {
      background-color: #f5f5f5;
      border-color: #d0d0d0;
    }

    @media (max-width: 480px) {
      width: 100%;
    }
  }
`;

const DeleteButton = styled(Button)`
  && {
    font-family: 'Urbanist';
    font-size: clamp(14px, 2vw, 16px);
    padding: 8px clamp(16px, 3vw, 24px);
    border-radius: 8px;
    text-transform: none;
    font-weight: 500;
    background-color: #dc2626;
    color: white;
    min-width: 120px;

    &:hover {
      background-color: #b91c1c;
    }

    &:disabled {
      background-color: #ef4444;
      color: white;
      opacity: 0.7;
    }

    @media (max-width: 480px) {
      width: 100%;
    }
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: clamp(16px, 3vw, 24px);
  right: clamp(16px, 3vw, 24px);
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #666666;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: #1a1a1a;
  }
`;

const ErrorMessage = styled(Typography)`
  color: #dc2626;
  font-size: 14px;
  margin-top: 8px;
  font-family: 'Urbanist';
`;

const DeleteModal = ({ 
  open, 
  onClose, 
  onDelete, 
  isDeleting = false, 
  error,
  title = "Are You Sure You Want to Delete?",
  description = "This action cannot be undone.",
  deleteButtonText = "Delete",
  children
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
    >
      <ModalContainer>
        <CloseButton onClick={onClose}>
          <CloseIcon />
        </CloseButton>

        {children ? (
          children
        ) : (
          <>
            <Title variant="h5">
              {title}
            </Title>

            <Description>
              {description}
            </Description>
          </>
        )}

        <ButtonContainer>
          <CancelButton
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </CancelButton>
          <DeleteButton
            onClick={onDelete}
            disabled={isDeleting}
          >
            {isDeleting ? <CircularProgress size={20} color="inherit" /> : deleteButtonText}
          </DeleteButton>
        </ButtonContainer>

        {error && (
          <ErrorMessage>
            {error}
          </ErrorMessage>
        )}
      </ModalContainer>
    </Modal>
  );
};

export default DeleteModal;