import React from 'react';
import { Box, Container } from '@mui/material';
import EnhancedCMEDetection from '../../components/cme/EnhancedCMEDetection';

const CMEDetection = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Container maxWidth="xl" sx={{ py: 2 }}>
        <EnhancedCMEDetection />
      </Container>
    </Box>
  );
};

export default CMEDetection;
