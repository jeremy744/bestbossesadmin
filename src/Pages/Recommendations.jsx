import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, IconButton, Box, CircularProgress } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import RecommendationsCard from '../Components/RecommendationsCard';
import { GetSingleData } from '../NetworkCalls/Products/ServerReq';

const Recommendations = () => {
    const { bossId } = useParams();
    const navigate = useNavigate();
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {
                console.log('Fetching recommendations for bossId:', bossId);
                const response = await GetSingleData(`recommendation/bossRecommendation/${bossId}`);
                console.log('API Response:', response);

                // Check if response is an array
                if (Array.isArray(response)) {
                    setRecommendations(response);
                    console.log('Set recommendations:', response);
                } else if (response?.data) {
                    // Fallback for response.data structure
                    setRecommendations(response.data);
                    console.log('Set recommendations:', response.data);
                } else {
                    console.log('No valid data in response');
                    setRecommendations([]);
                }
                setLoading(false);
            } catch (error) {
                console.error('Error fetching recommendations:', error);
                setLoading(false);
            }
        };

        if (bossId) {
            fetchRecommendations();
        }
    }, [bossId]);
    console.log('Current recommendations state:', recommendations);
    console.log('Is loading:', loading);

    return (
        <Container maxWidth="md" sx={{ py: 4 }}  >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 2 }}>
                <IconButton
                    onClick={() => navigate(-1)}
                    sx={{
                        bgcolor: 'background.paper',
                    }}
                >
                    <ArrowBackIcon />
                </IconButton>
                <Typography variant="h5" fontWeight={600}>
                    Recommendations
                </Typography>
            </Box>

            {loading ? (
                <Box display="flex" justifyContent="center" py={8}>
                    <CircularProgress />
                </Box>
            ) : recommendations.length > 0 ? (
                recommendations.map((recommendation) => (
                    <RecommendationsCard key={recommendation._id} data={recommendation} />
                ))
            ) : (
                <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                    <Typography color="text.secondary">No recommendations found</Typography>
                </Box>
            )}
        </Container>
    );
};

export default Recommendations;
