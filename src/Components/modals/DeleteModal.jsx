import React from 'react';
import { Modal, Box, Typography, Button, CircularProgress } from '@mui/material';
import styled from 'styled-components';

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

const DeleteButton = styled(Button)`
  && {
    background-color: #CC0000;
    color: white;
    width: 100%;
    padding: 12px;
    border-radius: 8px;
    text-transform: none;
    font-family: 'Urbanist';
    margin-top: 24px;

    &:hover {
      background-color: #b30000;
    }
  }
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
  showIcon = true,
  children
}) => {
  return (
    <Modal open={open} onClose={onClose}>
      <ModalContainer>
        {showIcon && (
          <svg xmlns="http://www.w3.org/2000/svg" width="158" height="144" viewBox="0 0 158 144" fill="none">
            <rect opacity="0.5" x="14.3691" width="51.5427" height="51.5427" rx="10" fill="#9499FF" />
            <rect opacity="0.5" x="128.32" y="32.8672" width="29.3594" height="29.3594" rx="10" fill="#3A43FF" />
            <rect opacity="0.5" x="0.320312" y="74.8672" width="31.5329" height="31.5329" rx="8" fill="#898FFF" />
            <rect opacity="0.5" x="114.607" y="106.82" width="36.5935" height="36.5935" rx="8" fill="url(#paint0_linear_802_4528)" />
            <circle cx="83.7969" cy="78.375" r="60" fill="#12188A" />
            <path d="M65.4629 58.5L102.289 98.2333" stroke="white" stroke-width="6.57608" stroke-linecap="round" />
            <path d="M102.289 58.5L65.463 98.2333" stroke="white" stroke-width="6.57608" stroke-linecap="round" />
            <defs>
              <linearGradient id="paint0_linear_802_4528" x1="106.82" y1="106.999" x2="153.32" y2="145.499" gradientUnits="userSpaceOnUse">
                <stop stop-color="#12188A" />
                <stop offset="1" stop-color="#222CF3" stop-opacity="0" />
              </linearGradient>
            </defs>
          </svg>
        )}

        {children ? (
          children
        ) : (
          <>
            <Typography
              variant="h5"
              sx={{
                fontSize: '24px',
                fontWeight: 600,
                marginBottom: '16px',
                fontFamily: 'Urbanist'
              }}
            >
              {title}
            </Typography>

            <Typography
              sx={{
                color: '#666666',
                fontSize: '14px',
                lineHeight: '20px',
                fontFamily: 'Urbanist'
              }}
            >
              {description}
            </Typography>
          </>
        )}

        {error && (
          <Typography
            sx={{
              color: '#CC0000',
              fontSize: '14px',
              marginTop: '12px',
              fontFamily: 'Urbanist'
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
              {`${deleteButtonText}ing...`}
            </>
          ) : (
            deleteButtonText
          )}
        </DeleteButton>
      </ModalContainer>
    </Modal>
  );
};

export default DeleteModal;