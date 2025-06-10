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

    const fetchRecommendations = async () => {
        setLoading(true);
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
        } catch (error) {
            console.error('Error fetching recommendations:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (bossId) {
            fetchRecommendations();
        }
    }, [bossId]);

    return (
        <Box sx={{ maxWidth: '800px', mx: 'auto', p: 3, backgroundColor: '#ffffff', minHeight: '100vh' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 2 }}>
                <IconButton
                    onClick={() => navigate(-1)}
                    sx={{
                        bgcolor: 'white',
                        // border: '1px solid #E5E5E5',
                        '&:hover': {
                            bgcolor: '#f9f9f9'
                        }
                    }}
                >
                    <ArrowBackIcon />
                </IconButton>
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 600,
                        color: '#1a1a1a',
                        fontSize: '24px'
                    }}
                >
                    Recommendations
                </Typography>
            </Box>
            <Box sx={{ borderRadius: '12px', p: 3, backgroundColor: '#FFFFFF', boxShadow: "-2px 2px 12px 0px rgba(0, 0, 0, 0.12)" }}>
                {loading ? (
                    <Box
                        display="flex"
                        flexDirection="column"
                        justifyContent="center"
                        alignItems="center"
                        py={8}
                        gap={2}
                    >
                        <CircularProgress size={40} sx={{ color: '#12188A' }} />
                    </Box>
                ) : recommendations.length > 0 ? (
                    recommendations.map((recommendation) => (
                        <RecommendationsCard 
                            key={recommendation._id} 
                            data={recommendation} 
                            reloadData={fetchRecommendations}
                        />
                    ))
                ) : (
                    <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                        <Typography color="text.secondary">No recommendations found</Typography>
                    </Box>
                )}
            </Box>
        </Box>
    );
};

export default Recommendations;