import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import PredictionAnalysisComponent from '../../components/cme/PredictionAnalysis';

const PredictionAnalysis = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Container maxWidth="xl">
        <Typography variant="h4" component="h1" gutterBottom>
          Prediction & AI Analysis
        </Typography>
        <PredictionAnalysisComponent />
      </Container>
    </Box>
  );
};

export default PredictionAnalysis;
