import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import LiveDataMonitoringComponent from '../../components/cme/LiveDataMonitoring';

const LiveDataMonitoring = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Container maxWidth="xl">
        <Typography variant="h4" component="h1" gutterBottom>
          Live Data Monitoring
        </Typography>
        <LiveDataMonitoringComponent />
      </Container>
    </Box>
  );
};

export default LiveDataMonitoring;
