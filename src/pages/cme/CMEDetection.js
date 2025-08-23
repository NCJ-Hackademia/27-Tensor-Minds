import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import CMEDetectionComponent from '../../components/cme/CMEDetection';

const CMEDetection = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Container maxWidth="xl">
        <Typography variant="h4" component="h1" gutterBottom>
          CME Detection
        </Typography>
        <CMEDetectionComponent />
      </Container>
    </Box>
  );
};

export default CMEDetection;
