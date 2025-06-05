import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Avatar,
  Divider,
  List,
  ListItem,
  Stack
} from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import StarIcon from '@mui/icons-material/Star';

const RecommendationsCard = ({ data }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: 3,
        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)',
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar
              sx={{ width: 48, height: 48 }}
              alt={data.userName}
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${data.userName}`}
            />
            <Box>
              <Typography variant="subtitle1" fontWeight={600}>
                {data.userName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {formatDate(data.createdAt)}
              </Typography>
            </Box>
          </Box>
          <Stack direction="row" spacing={1}>
            <IconButton
              size="small"
              onClick={() => window.open(data.profileUrl, '_blank')}
              sx={{ color: '#0A66C2' }}
            >
              <LinkedInIcon />
            </IconButton>
            <IconButton size="small" color="error">
              <DeleteOutlineIcon />
            </IconButton>
          </Stack>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <StarIcon sx={{ color: '#FFB400', mr: 1 }} />
          <Typography variant="subtitle2" fontWeight={600}>
            Nominator's Perspective
          </Typography>
        </Box>

        <List sx={{ p: 0 }}>
          <ListItem sx={{ px: 0, display: 'block' }}>
            <Typography variant="subtitle2" color="text.primary" gutterBottom>
              Most Outstanding Aspect Of This Boss's Leadership
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {data.recommendation.q1}
            </Typography>
          </ListItem>

          <Divider sx={{ my: 2 }} />

          <ListItem sx={{ px: 0, display: 'block' }}>
            <Typography variant="subtitle2" color="text.primary" gutterBottom>
              What Makes This Boss Exceptional
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {data.recommendation.q2}
            </Typography>
          </ListItem>

          <Divider sx={{ my: 2 }} />

          <ListItem sx={{ px: 0, display: 'block' }}>
            <Typography variant="subtitle2" color="text.primary" gutterBottom>
              Unique Qualities Or Traits
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {data.recommendation.q4}
            </Typography>
          </ListItem>
        </List>
      </CardContent>
    </Card>
  );
};

export default RecommendationsCard;
