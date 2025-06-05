import React, { useState } from 'react';
import { Dialog, IconButton, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import styled from 'styled-components';
import ButtonComponent from './buttton';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import DeleteBossModal from './modals/DeleteModal';
import { toast } from 'react-toastify';

const SideDrawer = styled(Dialog)`
  .MuiDialog-paper {
    position: fixed;
    right: 0;
    top: 0;
    margin: 0;
    height: 100vh;
    max-height: 100vh;
    max-width: 400px;
    width: 400px;
    border-radius: 0;
    overflow-y: auto;
  }
  
  @media (max-width: 768px) {
    .MuiDialog-paper {
      width: 100%;
      max-width: 100%;
    }
  }
`;

const ModalHeader = styled.div`
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  top: 0;
  z-index: 1;
  
`;

const Title = styled.h2`
  margin: 0;
  font-family: 'Urbanist', sans-serif;
  font-size: 20px;
  font-weight: 600;
  color: #333;
`;

const ProfileSection = styled.div`
  text-align: center;
  padding: 24px;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const ProfileImage = styled.img`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  margin-bottom: 12px;
  object-fit: cover;
`;

const BossName = styled.h3`
  margin: 0 0 12px 0;
  font-family: 'Urbanist', sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: #333;
`;

const LinkedInButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border: 1px solid #000000;
  border-radius: 16px;
  background: white;
  color: #000000;
  cursor: pointer;
  font-family: 'Urbanist', sans-serif;
  font-size: 13px;
  font-weight: 500;
  
  &:hover {
    background: #f0f8ff;
  }

  svg:first-child {
    font-size: 14px;
    color: #2B73EF;
  }
`;

// Update the InfoGrid styling
const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 16px;
  gap: 16px;
  border-radius: 12px;
  background: #FFF;
  box-shadow: -1.186px 1.186px 7.113px 0px rgba(0, 0, 0, 0.12);
  margin: 16px 24px;
`;

// Update the InfoItem styling
const InfoItem = styled.div`
  text-align: left;
`;

// Update the InfoLabel styling
const InfoLabel = styled.div`
  color: #666;
  font-size: 11px;
  margin-bottom: 4px;
  font-family: 'Urbanist', sans-serif;
  font-weight: 500;
`;

// Update the InfoValue styling
const InfoValue = styled.div`
  font-size: 13px;
  font-family: 'Urbanist', sans-serif;
  font-weight: 500;
  color: #333;
  display: flex;
  align-items: center;
  gap: 4px;
`;

// Update the SectionTitle styling
const SectionTitle = styled.h4`
  margin: 0 0 24px 0;
  font-family: 'Urbanist', sans-serif;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #333;
`;

const ContentSection = styled.div`
  margin: 16px 24px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: #FFF;
  box-shadow: -1.186px 1.186px 7.113px 0px rgba(0, 0, 0, 0.12);
`;

const CompanyLink = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  color: #333;

  &:hover {
    color: #12188A;
  }

  svg {
    font-size: 14px;
  }
`;

const ContentItem = styled.div`
  margin-bottom: 10px;
`;

const ItemTitle = styled.h5`
  margin: 0 0 8px 0;
  font-family: 'Urbanist', sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #333;
`;

const ItemText = styled.p`
  margin: 0;
  color: #666;
  font-size: 14px;
  font-family: 'Urbanist', sans-serif;
  line-height: 1.5;
`;

const ActionButtons = styled.div`
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 8px; 
  background: white;
`;

const BossDetailsModal = ({ open, onClose, bossDetails, authToken }) => {
    const navigate = useNavigate();
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState(null);

    const handleDeleteConfirm = async () => {
        try {
            setIsDeleting(true);
            setError(null);
            const bossId = bossDetails.id || bossDetails._id;
            
            const Info = localStorage.getItem("info");
            if (!Info) {
                throw new Error('No authentication found');
            }
            const token = JSON.parse(Info)?.token;
            const userId = JSON.parse(Info)?.userId;

            const response = await axios.delete(
                `http://localhost:5000/boss/deleteBoss/${bossId}?userId=${userId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.status === 200) {
                toast.success("Boss deleted successfully");
                setOpenDeleteModal(false);
                onClose();
                window.location.reload(); // Reload the page to refresh the data
            }
        } catch (error) {
            console.error('Error deleting boss:', error);
            if (error.response?.status === 401) {
                toast.error('Unauthorized access. Please log in again.');
                navigate('/');
            } else {
                toast.error('Failed to delete boss. Please try again.');
            }
        } finally {
            setIsDeleting(false);
        }
    };


    const handleViewRecommendations = () => {
        // Check for both id and _id since MongoDB sometimes returns either format
        const bossId = bossDetails.id || bossDetails._id;
        if (bossId) {
            console.log('Navigating to recommendations with ID:', bossId);
            onClose();
            navigate(`/recommendations/${bossId}`);
        } else {
            console.error('Boss ID is missing', bossDetails);
            // Optionally show an error message to the user
            alert('Unable to view recommendations: Boss ID is missing');
        }
    };
    const ArrowIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M9.48339 8.51334C9.40346 8.51318 9.32687 8.48129 9.27043 8.42469C9.21399 8.36809 9.18233 8.29141 9.1824 8.21148L9.1884 3.82127L3.43915 9.5539C3.3825 9.61038 3.30574 9.64205 3.22575 9.64193C3.14576 9.64181 3.06908 9.60993 3.0126 9.55328C2.95612 9.49664 2.92446 9.41987 2.92457 9.33988C2.92469 9.25989 2.95658 9.18322 3.01322 9.12674L8.76247 3.3941L4.37226 3.3874C4.29416 3.38453 4.22022 3.35145 4.16603 3.29515C4.11183 3.23884 4.08161 3.1637 4.08172 3.08555C4.08183 3.0074 4.11227 2.93234 4.16663 2.87619C4.22099 2.82005 4.29502 2.78719 4.37313 2.78455L9.49167 2.79195C9.57159 2.79212 9.64819 2.824 9.70462 2.8806C9.76106 2.9372 9.79272 3.01389 9.79266 3.09381L9.78525 8.21235C9.78508 8.29228 9.7532 8.36887 9.6966 8.42531C9.64 8.48175 9.56331 8.51341 9.48339 8.51334Z" fill="#181C23" />
        </svg>
    );

    const WriteIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9.89694 14.4803L4.33711 15.5128C3.2707 15.7108 2.73751 15.8098 2.43033 15.5026C2.12316 15.1954 2.22217 14.6622 2.4202 13.5957L3.45263 8.03563C3.61819 7.1441 3.70097 6.6983 3.99484 6.42895C4.28873 6.1596 4.82618 6.10703 5.90108 6.00189C6.93707 5.90056 7.91752 5.54542 8.93945 4.52344L13.4095 8.99386C12.3876 10.0159 12.0322 10.9956 11.9307 12.0317C11.8255 13.1068 11.7728 13.6443 11.5035 13.9381C11.2342 14.2319 10.7884 14.3147 9.89694 14.4803Z" stroke="black" stroke-width="0.941064" stroke-linejoin="round" />
            <path d="M8.19553 11.3812C7.7787 11.3136 7.39759 11.1322 7.09763 10.8323M7.09763 10.8323C6.79765 10.5324 6.61633 10.1512 6.54867 9.73438M7.09763 10.8323L2.98047 14.9494" stroke="black" stroke-width="0.941064" stroke-linecap="round" />
            <path d="M8.93945 4.52409C9.47012 3.74116 10.1889 2.42406 11.2538 2.29724C11.9807 2.21068 12.583 2.81289 13.7874 4.01732L13.9163 4.1462C15.1207 5.35063 15.7229 5.95284 15.6363 6.67977C15.5095 7.74469 14.1924 8.46347 13.4095 8.99414" stroke="black" stroke-width="0.941064" stroke-linejoin="round" />
        </svg>
    );

    return (
        <SideDrawer
            open={open}
            onClose={onClose}
            anchor="right"
            PaperProps={{
                style: {
                    position: 'fixed',
                    right: 0,
                    top: 0,
                    height: '100vh',
                    maxWidth: '400px',
                    width: '400px',
                    margin: 0,
                    borderRadius: 0,
                }
            }}
        >
            <ModalHeader>
                <Title>Boss Details</Title>
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </ModalHeader>

            <ProfileSection>
                <ProfileImage src={bossDetails.profilePicture} alt={bossDetails.bossName} />
                <BossName>{bossDetails.bossName}</BossName>
                <LinkedInButton>
                    <LinkedInIcon />
                    LinkedIn
                    <ArrowIcon />
                </LinkedInButton>
            </ProfileSection>

            <InfoGrid>
                <InfoItem>
                    <InfoLabel>Company</InfoLabel>
                    <InfoValue>
                        <CompanyLink>
                            {bossDetails.companyName}
                            <OpenInNewIcon style={{ fontSize: 14 }} />
                        </CompanyLink>
                    </InfoValue>
                </InfoItem>
                <InfoItem>
                    <InfoLabel>Industry</InfoLabel>
                    <InfoValue>{bossDetails.industry}</InfoValue>
                </InfoItem>
                <InfoItem>
                    <InfoLabel>Function</InfoLabel>
                    <InfoValue>{bossDetails.function}</InfoValue>
                </InfoItem>
            </InfoGrid>

            <ContentSection>
                <SectionTitle>
                    <WriteIcon />
                    Boss's Own Words
                </SectionTitle>
                <ContentItem>
                    <ItemTitle>Core Beliefs Or Principles</ItemTitle>
                    <ItemText>
                        Lorem ipsum dolor sit amet consectetur. Sit bibendum pulvi nar
                        vitae in in vel orci semper arcu. Faucibus
                    </ItemText>
                </ContentItem>
                <ContentItem>
                    <ItemTitle>Help Team Members Grow</ItemTitle>
                    <ItemText>
                        Lorem ipsum dolor sit amet consectetur. Sit bibendum pul vinar
                        vitae in in vel orci semper arcu. Faucibus
                    </ItemText>
                </ContentItem>
                <ContentItem>
                    <ItemTitle>Brief Anecdote Or Story</ItemTitle>
                    <ItemText>
                        Lorem ipsum dolor sit amet consectetur. Sit bibendum pul vinar
                        vitae in in vel orci semper arcu. Faucibus
                    </ItemText>
                </ContentItem>
            </ContentSection>

            <ActionButtons>
                <ButtonComponent
                    name="View All Recommendations"
                    onClick={handleViewRecommendations}
                    styles={{
                        backgroundColor: "white",
                        color: "#000000",
                        border: "1px solid #000000",
                        margin: "0",
                        '&:hover': {
                            backgroundColor: "#f8f9ff",
                        }
                    }}
                />
                <ButtonComponent
                    name="Delete Boss"
                    onClick={() => setOpenDeleteModal(true)}
                    styles={{
                        backgroundColor: "#CC0000",
                        margin: "0",
                        '&:hover': {
                            backgroundColor: "#b30000",
                        }
                    }}
                />
            </ActionButtons>
            <DeleteBossModal
                open={openDeleteModal}
                onClose={() => setOpenDeleteModal(false)}
                onDelete={handleDeleteConfirm}
                isDeleting={isDeleting}
            />
        </SideDrawer>
    );
};

export default BossDetailsModal;