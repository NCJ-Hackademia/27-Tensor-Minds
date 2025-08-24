import React, { useState, useEffect } from 'react';
import { Container, Box, Tabs, Tab, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import LiveDataMonitoring from '../../components/cme/LiveDataMonitoring';
import CMEDetection from '../../components/cme/CMEDetection';
import PredictionAnalysis from '../../components/cme/PredictionAnalysis';
import { fetchLiveData, fetchCMEData, fetchPredictions } from '../../services/cmeService';

const StyledTabs = styled(Tabs)(({ theme }) => ({
  '& .MuiTabs-indicator': {
    backgroundColor: theme.palette.primary.main,
    height: 3,
  },
  '& .MuiTab-root': {
    textTransform: 'none',
    fontWeight: 600,
    fontSize: '0.875rem',
    marginRight: theme.spacing(4),
    color: theme.palette.text.secondary,
    '&.Mui-selected': {
      color: theme.palette.primary.main,
    },
    '&:hover': {
      color: theme.palette.primary.main,
      opacity: 1,
    },
  },
}));

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`cme-tabpanel-${index}`}
      aria-labelledby={`cme-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const CMEMonitoring = () => {
  const [tabValue, setTabValue] = useState(0);
  const [liveData, setLiveData] = useState(null);
  const [cmeAlerts, setCmeAlerts] = useState([]);
  const [predictions, setPredictions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [live, cme, pred] = await Promise.all([
          fetchLiveData(),
          fetchCMEData(),
          fetchPredictions()
        ]);
        setLiveData(live);
        setCmeAlerts(cme);
        setPredictions(pred);
        setError(null);
      } catch (err) {
        console.error('Error loading CME data:', err);
        setError('Failed to load CME data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
    const interval = setInterval(loadData, 300000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          Loading CME monitoring data...
        </Paper>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Paper sx={{ p: 3, color: 'error.main' }}>
          {error}
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <StyledTabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="CME monitoring tabs"
        >
          <Tab label="Live Data Monitoring" id="cme-tab-0" />
          <Tab label="CME Detection" id="cme-tab-1" />
          <Tab label="Prediction & AI Analysis" id="cme-tab-2" />
        </StyledTabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        <LiveDataMonitoring data={liveData} />
      </TabPanel>
      <TabPanel value={tabValue} index={1}>
        <CMEDetection alerts={cmeAlerts} />
      </TabPanel>
      <TabPanel value={tabValue} index={2}>
        <PredictionAnalysis predictions={predictions} />
      </TabPanel>
    </Container>
  );
};

export default CMEMonitoring;
