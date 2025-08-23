import React, { useState, useEffect } from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip as ChartTooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Divider,
  Chip,
  IconButton,
  Tooltip,
  Paper,
  useTheme
} from '@mui/material';

// Icons replaced with text placeholders
const TimelineIcon = () => <span>📊</span>;
const SpeedIcon = () => <span>⚡</span>;
const WarningIcon = () => <span>⚠️</span>;
const CheckCircleIcon = () => <span>✅</span>;
const RefreshIcon = () => <span>🔄</span>;
const ErrorIcon = () => <span>❌</span>;
const InfoIcon = () => <span>ℹ️</span>;

// Register ChartJS components
ChartJS.register(
  ArcElement,
  ChartTooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const PredictionAnalysis = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [predictionData, setPredictionData] = useState(null);
  const [error, setError] = useState(null);

  const fetchPredictions = async () => {
    try {
      setLoading(true);
      // In a real app, this would be an API call
      // const response = await fetch('/api/cme/predictions');
      // const data = await response.json();
      
      // Mock data for development
      const mockData = {
        prediction: Math.random() > 0.5,
        confidence: Math.random().toFixed(2),
        impactProbabilities: {
          geomagnetic: Math.floor(Math.random() * 100),
          radioBlackout: Math.floor(Math.random() * 80),
          radiation: Math.floor(Math.random() * 60)
        },
        modelInfo: {
          version: '1.0.0',
          lastUpdated: new Date().toISOString(),
          accuracy: '92.5%'
        }
      };
      
      setPredictionData(mockData);
      setError(null);
    } catch (err) {
      console.error('Error fetching predictions:', err);
      setError('Failed to load prediction data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPredictions();
  }, []);

  if (loading && !predictionData) {
    return (
      <Box sx={{ width: '100%', textAlign: 'center', p: 4 }}>
        <LinearProgress />
        <Typography variant="body1" sx={{ mt: 2 }}>Loading prediction data...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Paper elevation={3} sx={{ p: 3, textAlign: 'center', bgcolor: 'error.light' }}>
        <ErrorIcon color="error" sx={{ fontSize: 40, mb: 2 }} />
        <Typography variant="h6" color="error" gutterBottom>
          Error Loading Prediction Data
        </Typography>
        <Typography variant="body1" paragraph>
          {error}
        </Typography>
        <IconButton color="primary" onClick={fetchPredictions}>
          <RefreshIcon />
          <Typography variant="button" sx={{ ml: 1 }}>Retry</Typography>
        </IconButton>
      </Paper>
    );
  }

  const impactData = {
    labels: ['Geomagnetic Storm', 'Radio Blackout', 'Radiation Storm'],
    datasets: [
      {
        label: 'Impact Probability (%)',
        data: [
          predictionData.impactProbabilities.geomagnetic,
          predictionData.impactProbabilities.radioBlackout,
          predictionData.impactProbabilities.radiation
        ],
        backgroundColor: [
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(255, 99, 132, 0.6)'
        ],
        borderColor: [
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(255, 99, 132, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const confidenceData = {
    labels: ['Confidence', 'Uncertainty'],
    datasets: [
      {
        data: [
          predictionData.confidence * 100,
          (1 - predictionData.confidence) * 100
        ],
        backgroundColor: [
          theme.palette.primary.main,
          theme.palette.grey[300]
        ],
        borderWidth: 1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.raw}%`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Probability (%)'
        }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.raw.toFixed(1)}%`;
          }
        }
      }
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Halo CME Prediction & Analysis
        </Typography>
        <Tooltip title="Refresh predictions">
          <IconButton onClick={fetchPredictions} disabled={loading}>
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                {predictionData.prediction ? (
                  <WarningIcon color="warning" sx={{ mr: 1 }} />
                ) : (
                  <CheckCircleIcon color="success" sx={{ mr: 1 }} />
                )}
                <Typography variant="h6">
                  {predictionData.prediction ? 'Halo CME Detected' : 'No Halo CME Detected'}
                </Typography>
              </Box>
              <Box sx={{ mb: 3 }}>
                <Typography variant="body1" paragraph>
                  {predictionData.prediction
                    ? 'A potential Halo CME has been detected with a confidence level of:'
                    : 'No Halo CME events are currently predicted. Confidence level:'}
                </Typography>
                <Box sx={{ width: '100%', mb: 2 }}>
                  <LinearProgress 
                    variant="determinate" 
                    value={predictionData.confidence * 100} 
                    color={predictionData.confidence > 0.7 ? 'success' : predictionData.confidence > 0.4 ? 'warning' : 'error'}
                    sx={{ height: 10, borderRadius: 5, mb: 1 }}
                  />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Confidence
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {(predictionData.confidence * 100).toFixed(1)}%
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  Model Information
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Version:</Typography>
                  <Typography variant="body2">{predictionData.modelInfo.version}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Accuracy:</Typography>
                  <Typography variant="body2">{predictionData.modelInfo.accuracy}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Last Updated:</Typography>
                  <Typography variant="body2">
                    {new Date(predictionData.modelInfo.lastUpdated).toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Impact Probabilities
              </Typography>
              <Box sx={{ height: 300 }}>
                <Bar data={impactData} options={chartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Prediction Confidence
              </Typography>
              <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Box sx={{ width: '70%' }}>
                  <Doughnut data={confidenceData} options={doughnutOptions} />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Model Details
              </Typography>
              <Typography variant="body2" paragraph>
                This prediction is generated using a machine learning model trained on historical CME data from ISRO's solar observation missions.
              </Typography>
              <Typography variant="body2" paragraph>
                The model analyzes various solar parameters including solar wind speed, magnetic field data, and solar imagery to predict Halo CME events.
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Model Features
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                {['Solar Wind Speed', 'Magnetic Field', 'Proton Density', 'Plasma Temperature', 'X-ray Flux'].map((feature) => (
                  <Chip key={feature} label={feature} size="small" variant="outlined" />
                ))}
              </Box>
              <Divider sx={{ my: 2 }} />
              <Typography variant="caption" color="text.secondary">
                Last model update: {new Date(predictionData.modelInfo.lastUpdated).toLocaleDateString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PredictionAnalysis;
