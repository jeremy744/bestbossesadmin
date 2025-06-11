import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Stack,
  useTheme,
  useMediaQuery
} from '@mui/material';
import DeleteModal from './modals/DeleteModal';
import { axiosInstance } from '../axios';

const RecommendationsCard = ({ data, onDeleted, reloadData }) => {
  const [openDeleteModal, setOpenDeleteModal] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [error, setError] = React.useState('');
  const theme = useTheme();
  const isMobile = useMediaQuery('(max-width:600px)');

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
          reloadData();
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
    <Card sx={{
      mb: 2,
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      overflow: 'visible'
    }}>
      <CardContent sx={{
        p: { xs: 2, sm: 3 },
        '&:last-child': { pb: { xs: 2, sm: 3 } }
      }}>
        <Box sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          mb: 2.5,
          gap: { xs: 2, sm: 0 }
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 500,
                color: '#1a1a1a',
                fontSize: { xs: '15px', sm: '16px' },
                fontFamily: 'Urbanist'
              }}
            >
              {data.userName}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#888888',
                fontSize: { xs: '12px', sm: '13px' },
                fontFamily: 'Urbanist'
              }}
            >
              {formatTimeAgo(data.createdAt)}
            </Typography>
          </Box>

          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={1}
            width={{ xs: '100%', sm: 'auto' }}
          >
            <Button
              variant="outlined"
              size="small"
              fullWidth={isMobile}
              sx={{
                minWidth: 'auto',
                px: 2,
                py: 0.75,
                borderColor: '#000000',
                color: '#000000',
                borderRadius: '52px',
                fontSize: { xs: '12px', sm: '13px' },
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
              Delete
            </Button>
            <Button
              variant="contained"
              size="small"
              fullWidth={isMobile}
              onClick={() => window.open(data.profileUrl, '_blank')}
              sx={{
                px: 2,
                py: 0.75,
                borderRadius: '20px',
                textTransform: 'none',
                border: '1px solid #000000',
                backgroundColor: '#ffffff',
                fontSize: { xs: '12px', sm: '13px' },
                fontWeight: 400,
                fontFamily: 'Urbanist',
                color: '#000000',
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#f9f9f9',
                  boxShadow: 'none'
                }
              }}
            >
              LinkedIn
            </Button>
          </Stack>
        </Box>

        {/* Content Sections */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 2.5 } }}>
          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 500,
                color: '#1a1a1a',
                mb: 0.5,
                fontSize: { xs: '13px', sm: '14px' },
                fontFamily: 'Urbanist',
                wordWrap: 'break-word',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              Most Outstanding Aspect Of This Boss's Leadership
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#666666',
                lineHeight: 1.5,
                fontSize: { xs: '13px', sm: '14px' },
                fontFamily: 'Urbanist',
                wordWrap: 'break-word',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              {data.recommendation.q1}
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 500,
                color: '#1a1a1a',
                mb: 0.5,
                fontSize: { xs: '13px', sm: '14px' },
                fontFamily: 'Urbanist',
                wordWrap: 'break-word',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              What Makes This Boss Exceptional
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#666666',
                lineHeight: 1.5,
                fontSize: { xs: '13px', sm: '14px' },
                fontFamily: 'Urbanist',
                wordWrap: 'break-word',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              {data.recommendation.q2}
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 500,
                color: '#1a1a1a',
                mb: 0.5,
                fontSize: { xs: '13px', sm: '14px' },
                fontFamily: 'Urbanist',
                wordWrap: 'break-word',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              Top 3 Strengths
            </Typography>
            <Box 
              component="ul" 
              sx={{
                m: 0,
                p: 0,
                pl: { xs: 2, sm: 3 },
                listStyleType: 'disc',
                '& li': {
                  color: '#666666',
                  fontSize: { xs: '13px', sm: '14px' },
                  lineHeight: 1.5,
                  mb: 0.25,
                  fontFamily: 'Urbanist',
                  '&::marker': {
                    color: '#666666',
                    fontSize: { xs: '11px', sm: '12px' }
                  }
                }
              }}
            >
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