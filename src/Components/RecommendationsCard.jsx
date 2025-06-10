import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Stack
} from '@mui/material';
import DeleteModal from './modals/DeleteModal';
import { axiosInstance } from '../axios';

const RecommendationsCard = ({ data, onDeleted, reloadData }) => {
  const [openDeleteModal, setOpenDeleteModal] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleDelete = async () => {
    setIsDeleting(true);
    setError('');
    try {
        const response = await axiosInstance.delete(
            `/recommendation/deleteRecommendation/${data._id}`
        );

        if (response.data.success) {
            setOpenDeleteModal(false);
            if (typeof reloadData === 'function') {
                reloadData(); // Call the reload function after successful deletion
            }
        } else {
            setError(response.data.message || 'Delete failed');
        }
    } catch (err) {
        setError(err.response?.data?.message || 'Server error');
    } finally {
        setIsDeleting(false);
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - new Date(date)) / (1000 * 60));

    if (diffInMinutes < 60) {
      return `${diffInMinutes} min ago`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  };

  const formatStrengths = (strengthsText) => {
    if (!strengthsText) return [];
    return strengthsText.split('\n').filter(strength => strength.trim());
  };

  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: '12px',
      }}
    >
      <CardContent sx={{
        p: 3, '&:last-child': { pb: 3 }
      }}>
        <Box sx={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 500,
                color: '#1a1a1a',
                fontSize: '16px',
                fontFamily: 'Urbanist'
              }}
            >
              {data.userName}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#888888',
                fontSize: '13px',
                fontFamily: 'Urbanist'
              }}
            >
              {formatTimeAgo(data.createdAt)}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1}>
            <Button
              variant="outlined"
              size="small"
              sx={{
                minWidth: 'auto',
                px: 2,
                py: 0.75,
                borderColor: '#000000',
                color: '#000000',
                borderRadius: '52px',
                fontSize: '13px',
                fontWeight: 400,
                textTransform: 'none',
                fontFamily: 'Urbanist',
                '&:hover': {
                  borderColor: '#000000',
                  backgroundColor: '#f9f9f9'
                }
              }}
              onClick={() => setOpenDeleteModal(true)}
            >
              Delete <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                <path d="M11.2656 9.375C11.2656 9.27554 11.2261 9.18016 11.1558 9.10983C11.0855 9.03951 10.9901 9 10.8906 9C10.7912 9 10.6958 9.03951 10.6255 9.10983C10.5551 9.18016 10.5156 9.27554 10.5156 9.375V17.625C10.5156 17.7245 10.5551 17.8198 10.6255 17.8902C10.6958 17.9605 10.7912 18 10.8906 18C10.9901 18 11.0855 17.9605 11.1558 17.8902C11.2261 17.8198 11.2656 17.7245 11.2656 17.625V9.375ZM14.6406 9C14.7401 9 14.8355 9.03951 14.9058 9.10983C14.9761 9.18016 15.0156 9.27554 15.0156 9.375V17.625C15.0156 17.7245 14.9761 17.8198 14.9058 17.8902C14.8355 17.9605 14.7401 18 14.6406 18C14.5412 18 14.4458 17.9605 14.3755 17.8902C14.3051 17.8198 14.2656 17.7245 14.2656 17.625V9.375C14.2656 9.27554 14.3051 9.18016 14.3755 9.10983C14.4458 9.03951 14.5412 9 14.6406 9ZM16.1406 4.875V5.25H22.1406C22.2401 5.25 22.3355 5.28951 22.4058 5.35984C22.4761 5.43016 22.5156 5.52554 22.5156 5.625C22.5156 5.72446 22.4761 5.81984 22.4058 5.89016C22.3355 5.96049 22.2401 6 22.1406 6H20.2334L19.0124 19.4303C18.9362 20.2691 18.5491 21.0492 17.9271 21.6172C17.3051 22.1852 16.4932 22.5001 15.6509 22.5H9.88037C9.03806 22.5001 8.22615 22.1852 7.60416 21.6172C6.98217 21.0492 6.59506 20.2691 6.51888 19.4303L5.29788 6H3.39062C3.29117 6 3.19579 5.96049 3.12546 5.89016C3.05513 5.81984 3.01562 5.72446 3.01562 5.625C3.01562 5.52554 3.05513 5.43016 3.12546 5.35984C3.19579 5.28951 3.29117 5.25 3.39062 5.25H9.39062V4.875C9.39062 3.97989 9.7462 3.12145 10.3791 2.48851C11.0121 1.85558 11.8705 1.5 12.7656 1.5C13.6607 1.5 14.5192 1.85558 15.1521 2.48851C15.785 3.12145 16.1406 3.97989 16.1406 4.875ZM10.1406 4.875V5.25H15.3906V4.875C15.3906 4.17881 15.1141 3.51113 14.6218 3.01884C14.1295 2.52656 13.4618 2.25 12.7656 2.25C12.0694 2.25 11.4018 2.52656 10.9095 3.01884C10.4172 3.51113 10.1406 4.17881 10.1406 4.875ZM6.05162 6L7.26663 19.3627C7.32593 20.0149 7.62684 20.6213 8.11029 21.063C8.59373 21.5047 9.2248 21.7497 9.87963 21.75H15.6501C16.3052 21.7501 16.9366 21.5052 17.4204 21.0635C17.9042 20.6218 18.2053 20.0151 18.2646 19.3627L19.4804 6H6.05162Z" fill="black" />
              </svg>
            </Button>
            <Button
              variant="contained"
              size="small"
              startIcon={<svg xmlns="http://www.w3.org/2000/svg" width="27" height="26" viewBox="0 0 27 26" fill="none">
                <path d="M21.3467 3.25C21.9213 3.25 22.4723 3.47824 22.8786 3.88452C23.2849 4.2908 23.5131 4.84183 23.5131 5.41639V20.5811C23.5131 21.1557 23.2849 21.7067 22.8786 22.113C22.4723 22.5192 21.9213 22.7475 21.3467 22.7475H6.18201C5.60745 22.7475 5.05642 22.5192 4.65015 22.113C4.24387 21.7067 4.01563 21.1557 4.01562 20.5811V5.41639C4.01562 4.84183 4.24387 4.2908 4.65015 3.88452C5.05642 3.47824 5.60745 3.25 6.18201 3.25H21.3467ZM20.8051 20.0395V14.2986C20.8051 13.362 20.4331 12.4639 19.7709 11.8016C19.1086 11.1394 18.2105 10.7674 17.2739 10.7674C16.3532 10.7674 15.2808 11.3306 14.7609 12.1755V10.9732H11.7388V20.0395H14.7609V14.6994C14.7609 13.8653 15.4325 13.1829 16.2665 13.1829C16.6687 13.1829 17.0545 13.3427 17.3389 13.6271C17.6232 13.9114 17.783 14.2972 17.783 14.6994V20.0395H20.8051ZM8.21842 9.27256C8.70105 9.27256 9.16391 9.08083 9.50519 8.73956C9.84646 8.39829 10.0382 7.93542 10.0382 7.45279C10.0382 6.44542 9.22579 5.62219 8.21842 5.62219C7.73291 5.62219 7.26729 5.81506 6.92399 6.15836C6.58069 6.50167 6.38782 6.96729 6.38782 7.45279C6.38782 8.46016 7.21105 9.27256 8.21842 9.27256ZM9.72406 20.0395V10.9732H6.72361V20.0395H9.72406Z" fill="#2B73EF" />
              </svg>}
              onClick={() => window.open(data.profileUrl, '_blank')}
              sx={{
                px: 2,
                py: 0.75,
                borderRadius: '20px',
                textTransform: 'none',
                border: '1px solid #000000',
                backgroundColor: '#ffffff',
                fontSize: '13px',
                fontWeight: 400,
                fontFamily: 'Urbanist',
                color: '#000000',
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#ffffff',
                  boxShadow: 'none'
                }
              }}
            >
              LinkedIn
            </Button>
          </Stack>
        </Box>

        {/* Nominator's Perspective Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '20px',
            height: '20px'
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34" fill="none">
              <path d="M19.4461 4.88186L21.9392 9.90918C22.2792 10.609 23.1857 11.2803 23.9507 11.4088L28.4693 12.1657C31.359 12.6514 32.039 14.7651 29.9567 16.8503L26.4438 20.3923C25.8488 20.9921 25.5231 22.1489 25.7071 22.9774L26.7129 27.362C27.5061 30.8325 25.6788 32.1751 22.6333 30.3612L18.3979 27.8333C17.6331 27.3763 16.3724 27.3763 15.5932 27.8333L11.3579 30.3612C8.32657 32.1751 6.48512 30.8182 7.27837 27.362L8.28409 22.9774C8.46822 22.1489 8.14243 20.9921 7.54749 20.3923L4.03455 16.8503C1.96645 14.7651 2.63221 12.6514 5.52188 12.1657L10.0406 11.4088C10.7913 11.2803 11.6979 10.609 12.0378 9.90918L14.5309 4.88186C15.8907 2.15396 18.1004 2.15396 19.4461 4.88186Z" stroke="black" stroke-width="2.125" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </Box>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 500,
              color: '#1a1a1a',
              fontSize: '15px',
              fontFamily: 'Urbanist'
            }}
          >
            Nominator's Perspective
          </Typography>
        </Box>

        {/* Content Sections */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 500,
                color: '#1a1a1a',
                mb: 0.5,
                fontSize: '14px',
                fontFamily: 'Urbanist'
              }}
            >
              Most Outstanding Aspect Of This Boss's Leadership
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#666666',
                lineHeight: 1.5,
                fontSize: '14px',
                fontFamily: 'Urbanist',
                mb: 0
              }}
            >
              {data.recommendation.q1}
            </Typography>
          </Box>

          {/* What Makes Exceptional */}
          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 500,
                color: '#1a1a1a',
                mb: 0.5,
                fontSize: '14px',
                fontFamily: 'Urbanist'
              }}
            >
              What Makes This Boss Exceptional
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#666666',
                lineHeight: 1.5,
                fontSize: '14px',
                fontFamily: 'Urbanist',
                mb: 0
              }}
            >
              {data.recommendation.q2}
            </Typography>
          </Box>

          {/* Unique Qualities */}
          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 500,
                color: '#1a1a1a',
                mb: 0.5,
                fontSize: '14px',
                fontFamily: 'Urbanist'
              }}
            >
              Unique Qualities Or Traits
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#666666',
                lineHeight: 1.5,
                fontSize: '14px',
                fontFamily: 'Urbanist',
                mb: 0
              }}
            >
              {data.recommendation.q4}
            </Typography>
          </Box>
          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 500,
                color: '#1a1a1a',
                mb: 0.5,
                fontSize: '14px',
                fontFamily: 'Urbanist'
              }}
            >
              Top 3 Strengths
            </Typography>
            <Box component="ul" sx={{
              m: 0,
              p: 0, // Remove padding
              pl: 0, // Remove left padding
              listStyleType: 'disc',
              '& li': {
                color: '#666666',
                fontSize: '14px',
                lineHeight: 1.5,
                mb: 0.25,
                ml: 0, // Remove left margin
                pl: 0, // Remove left padding
                fontFamily: 'Urbanist',
                listStylePosition: 'inside', // This will align bullets with text
                '&::marker': {
                  color: '#666666',
                  fontSize: '12px'
                }
              }
            }}>
              {formatStrengths(data.recommendation.q3).map((strength, index) => (
                <Typography component="li" key={index} variant="body2">
                  {strength}
                </Typography>
              ))}
            </Box>
          </Box>
        </Box>
        <DeleteModal
          open={openDeleteModal}
          onClose={() => setOpenDeleteModal(false)}
          onDelete={handleDelete}
          isDeleting={isDeleting}
          error={error}
          title="Are you sure you want to delete this recommendation?"
          description="This action will permanently remove the recommendation from the boss's profile and cannot be undone."
          deleteButtonText="Delete Recommendation"
        />
      </CardContent>
    </Card>
  );
};

export default RecommendationsCard;