import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Grid, Paper, Button, 
  CircularProgress, Alert, AlertTitle, 
  IconButton, useTheme, Fade, Divider
} from '@mui/material';
import { 
  FiZap, FiRefreshCw, FiAlertTriangle, 
  FiInfo, FiSun, FiThermometer, 
  FiActivity, FiDownload
} from 'react-icons/fi';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement, 
  Title, 
  Tooltip as ChartTooltip, 
  Legend, 
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import annotationPlugin from 'chartjs-plugin-annotation';
import './CMEDetection.css';

// Register ChartJS components and plugins
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  ChartTooltip,
  Legend,
  Filler,
  annotationPlugin
);

// Mock ML Model Service with improved live data simulation
const mockMLService = {
  // Store the last data point for continuous updates
  lastData: null,
  
  getCurrentTimeStr: () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  },
  
  predictCME: async () => {
    return new Promise(resolve => {
      setTimeout(() => {
        const timestamp = new Date();
        const hasCME = Math.random() < 0.2;
        
        // If we have previous data, use it as a base and slightly modify it
        if (mockMLService.lastData) {
          const last = mockMLService.lastData;
          const timeStr = mockMLService.getCurrentTimeStr();
          
          // Create new data point with slight variations from the last one
          const newData = {
            timestamp: timestamp.toISOString(),
            time: timeStr,
            speed: Math.max(100, last.speed + (Math.random() * 100 - 50)),
            intensity: parseFloat(Math.max(0.1, last.intensity + (Math.random() * 0.5 - 0.25)).toFixed(1)),
            temperature: Math.max(3000, last.temperature + (Math.random() * 100 - 50)),
            cmeProbability: parseFloat(Math.min(0.95, Math.max(0.05, last.cmeProbability + (Math.random() * 0.1 - 0.05))).toFixed(2)),
            haloCME: {
              detected: hasCME,
              confidence: parseFloat((hasCME ? 0.7 + Math.random() * 0.3 : Math.random() * 0.3).toFixed(2)),
              timestamp: timestamp.toISOString()
            },
            position: { x: 0, y: 0, z: 0 }
          };
          
          mockMLService.lastData = newData;
          resolve(newData);
        } else {
          // First time, generate initial data
          const timeStr = mockMLService.getCurrentTimeStr();
          const newData = {
            timestamp: timestamp.toISOString(),
            time: timeStr,
            speed: Math.round(300 + Math.random() * 1000),
            intensity: parseFloat((1 + Math.random() * 9).toFixed(1)),
            temperature: Math.round(4000 + Math.random() * 6000),
            cmeProbability: parseFloat(Math.min(0.05 + Math.random() * 0.3, 0.95).toFixed(2)),
            haloCME: {
              detected: hasCME,
              confidence: parseFloat((hasCME ? 0.7 + Math.random() * 0.3 : Math.random() * 0.3).toFixed(2)),
              timestamp: timestamp.toISOString()
            },
            position: { x: 0, y: 0, z: 0 }
          };
          
          mockMLService.lastData = newData;
          resolve(newData);
        }
      }, 1000); // Reduced delay for better live feel
    });
  },
  
  getHistoricalData: async (hours = 24) => {
    const now = new Date();
    const data = [];
    
    // Generate initial data points
    for (let i = hours; i >= 0; i--) {
      const time = new Date(now);
      time.setHours(now.getHours() - i);
      const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      const baseSpeed = 300 + Math.sin(i / 2) * 200 + Math.random() * 100;
      const baseTemp = 5000 + Math.sin(i / 3) * 1000 + Math.random() * 500;
      const hasCME = Math.random() < 0.1;
      
      data.push({
        time: timeStr,
        timestamp: time.toISOString(),
        speed: Math.round(Math.max(100, baseSpeed + (Math.random() * 200 - 100))),
        intensity: parseFloat((1 + Math.random() * 9).toFixed(1)),
        temperature: Math.round(Math.max(3000, Math.min(10000, baseTemp + (Math.random() * 500 - 250)))),
        cmeProbability: parseFloat(Math.min(0.95, Math.max(0.05, 0.1 + Math.sin(i / 4) * 0.1 + Math.random() * 0.2)).toFixed(2)),
        haloCME: {
          detected: hasCME,
          confidence: parseFloat((hasCME ? 0.5 + Math.random() * 0.5 : Math.random() * 0.3).toFixed(2)),
          timestamp: time.toISOString()
        }
      });
    }
    
    // Store the last data point for continuous updates
    if (data.length > 0) {
      mockMLService.lastData = { ...data[data.length - 1] };
    }
    
    return data;
  }
};

const EnhancedCMEDetection = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [cmeData, setCmeData] = useState([]);
  const [cmeStatus, setCmeStatus] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [error, setError] = useState(null);
  const [isMounted, setIsMounted] = useState(true);

  // Function to update data
  const updateData = async () => {
    try {
      const currentData = await mockMLService.predictCME();
      
      if (isMounted) {
        setCmeData(prevData => {
          // Keep only the last 24 hours of data
          const newData = [...prevData, currentData];
          if (newData.length > 24) {
            return newData.slice(-24);
          }
          return newData;
        });
        
        setCmeStatus(currentData);
        setLastUpdated(new Date().toISOString());
        setError(null);
      }
    } catch (err) {
      console.error('Error updating CME data:', err);
      if (isMounted) {
        setError('Failed to update CME data. Trying again...');
      }
    }
  };

  // Initial data load
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        const historicalData = await mockMLService.getHistoricalData(24);
        
        if (isMounted) {
          setCmeData(historicalData);
          if (historicalData.length > 0) {
            setCmeStatus(historicalData[historicalData.length - 1]);
          }
          setLastUpdated(new Date().toISOString());
        }
      } catch (err) {
        console.error('Error loading initial CME data:', err);
        if (isMounted) {
          setError('Failed to load initial CME data. Please refresh the page.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadInitialData();

    // Set up live updates every 5 seconds
    const updateInterval = setInterval(updateData, 5000);

    // Cleanup function
    return () => {
      setIsMounted(false);
      clearInterval(updateInterval);
    };
  }, [isMounted]);

  const handleRefresh = () => {
    updateData();
  };

  // Get the latest data point for the status card
  const latestData = cmeData.length > 0 ? cmeData[cmeData.length - 1] : null;

  // Prepare chart data
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: theme.palette.text.primary,
        },
      },
      tooltip: {
        backgroundColor: theme.palette.background.paper,
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.secondary,
        borderColor: theme.palette.divider,
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: theme.palette.text.secondary,
        },
      },
      y: {
        grid: {
          color: theme.palette.divider,
        },
        ticks: {
          color: theme.palette.text.secondary,
        },
      },
    },
  };

  const speedIntensityData = {
    labels: cmeData.map(item => item.time),
    datasets: [
      {
        label: 'Speed (km/s)',
        data: cmeData.map(item => item.speed),
        borderColor: theme.palette.primary.main,
        backgroundColor: `${theme.palette.primary.main}20`,
        tension: 0.4,
        fill: true,
        yAxisID: 'y',
      },
      {
        label: 'Intensity',
        data: cmeData.map(item => item.intensity / 10), // Scale down for better visualization
        borderColor: theme.palette.secondary.main,
        backgroundColor: `${theme.palette.secondary.main}20`,
        tension: 0.4,
        fill: true,
        yAxisID: 'y1',
      },
    ],
  };

  const temperatureData = {
    labels: cmeData.map(item => item.time),
    datasets: [
      {
        label: 'Temperature (K)',
        data: cmeData.map(item => item.temperature),
        borderColor: theme.palette.warning.main,
        backgroundColor: `${theme.palette.warning.main}20`,
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            <FiZap style={{ marginRight: '10px', color: theme.palette.warning.main }} />
            CME Detection & Analysis
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Real-time monitoring of Coronal Mass Ejections using ML models and Aditya-L1 data
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          color="primary" 
          startIcon={<FiRefreshCw className={loading ? 'spin' : ''} />}
          onClick={handleRefresh}
          disabled={loading}
        >
          {loading ? 'Updating...' : 'Refresh Data'}
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          <AlertTitle>Error</AlertTitle>
          {error}
        </Alert>
      )}

      <Grid container spacing={3} direction="column">
        {/* CME Speed and Intensity Graph */}
        <Grid item xs={12} sx={{ mb: 3 }}>
          <Paper sx={{ p: 3, height: '100%', bgcolor: 'background.paper' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                <FiActivity style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                CME Speed and Intensity
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Last 24 Hours
              </Typography>
            </Box>
            <Box sx={{ height: 400, position: 'relative' }}>
              {loading ? (
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  alignItems: 'center', 
                  height: '100%',
                  position: 'absolute',
                  width: '100%',
                  zIndex: 1
                }}>
                  <CircularProgress />
                </Box>
              ) : null}
              <Fade in={!loading} timeout={500}>
                <Box sx={{ 
                  height: '100%', 
                  opacity: loading ? 0.5 : 1, 
                  transition: 'opacity 0.3s ease-in-out',
                  position: 'relative',
                  zIndex: 0
                }}>
                  <Line
                    data={speedIntensityData}
                    options={{
                      ...chartOptions,
                      animation: {
                        duration: 1000,
                        easing: 'easeInOutQuart'
                      },
                      scales: {
                        ...chartOptions.scales,
                        y: {
                          ...chartOptions.scales.y,
                          type: 'linear',
                          display: true,
                          position: 'left',
                          title: {
                            display: true,
                            text: 'Speed (km/s)',
                            color: theme.palette.primary.main,
                          },
                        },
                        y1: {
                          type: 'linear',
                          display: true,
                          position: 'right',
                          title: {
                            display: true,
                            text: 'Intensity',
                            color: theme.palette.secondary.main,
                          },
                          grid: {
                            drawOnChartArea: false,
                          },
                        },
                      },
                    }}
                  />
                </Box>
              </Fade>
            </Box>
          </Paper>
        </Grid>

        {/* Halo CME Detection Graph */}
        <Grid item xs={12} sx={{ mb: 3 }}>
          <Paper sx={{ p: 3, bgcolor: 'background.paper' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                <FiSun style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Halo CME Detection
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Real-time Monitoring
              </Typography>
            </Box>
            <Box sx={{ height: 300, position: 'relative' }}>
              {loading ? (
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  alignItems: 'center', 
                  height: '100%',
                  position: 'absolute',
                  width: '100%',
                  zIndex: 1
                }}>
                  <CircularProgress />
                </Box>
              ) : null}
              <Fade in={!loading} timeout={500}>
                <Box sx={{ height: '100%', position: 'relative', zIndex: 0 }}>
                  <Line
                    data={{
                      labels: cmeData.map(item => item.time),
                      datasets: [
                        {
                          label: 'Halo CME Confidence',
                          data: cmeData.map(item => item.haloCME.confidence * 100),
                          borderColor: theme.palette.warning.main,
                          backgroundColor: `${theme.palette.warning.main}20`,
                          tension: 0.4,
                          fill: true,
                          pointRadius: cmeData.map(item => item.haloCME.detected ? 5 : 0),
                          pointBackgroundColor: cmeData.map(item => 
                            item.haloCME.detected ? theme.palette.error.main : 'transparent'
                          ),
                        },
                      ],
                    }}
                    options={{
                      ...chartOptions,
                      scales: {
                        ...chartOptions.scales,
                        y: {
                          ...chartOptions.scales.y,
                          min: 0,
                          max: 100,
                          title: {
                            display: true,
                            text: 'Confidence (%)',
                            color: theme.palette.warning.main,
                          },
                        },
                      },
                      plugins: {
                        ...chartOptions.plugins,
                        annotation: {
                          annotations: {
                            threshold: {
                              type: 'line',
                              yMin: 70,
                              yMax: 70,
                              borderColor: theme.palette.error.main,
                              borderWidth: 1,
                              borderDash: [6, 6],
                              label: {
                                content: 'Detection Threshold',
                                enabled: true,
                                position: 'right',
                                backgroundColor: 'rgba(0,0,0,0.7)',
                                color: '#fff',
                                padding: 4,
                                borderRadius: 3,
                                font: {
                                  size: 10
                                }
                              }
                            }
                          }
                        }
                      },
                      elements: {
                        point: {
                          hoverRadius: 7,
                          hoverBorderWidth: 2,
                        }
                      }
                    }}
                  />
                </Box>
              </Fade>
            </Box>
            
            {latestData && latestData.haloCME.detected ? (
              <Alert 
                severity="warning" 
                icon={<FiAlertTriangle fontSize="inherit" />}
                sx={{ mt: 2 }}
                className="cme-alert"
              >
                <AlertTitle>Halo CME Detected</AlertTitle>
                A full-halo CME was detected at {new Date(latestData.haloCME.timestamp).toLocaleTimeString()} with a confidence of {Math.round(latestData.haloCME.confidence * 100)}%.
              </Alert>
            ) : (
              <Alert 
                severity="info" 
                icon={<FiInfo fontSize="inherit" />}
                sx={{ mt: 2 }}
              >
                <AlertTitle>No Halo CME Detected</AlertTitle>
                The system is monitoring for halo CMEs. No significant events detected in the last 24 hours.
              </Alert>
            )}
            
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Last updated: {latestData ? new Date(latestData.timestamp).toLocaleString() : 'N/A'}
              </Typography>
              <Button 
                variant="outlined" 
                size="small" 
                startIcon={<FiDownload />}
                onClick={() => alert('Exporting CME data...')}
              >
                Export Data
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Temperature Graph */}
        <Grid item xs={12} sx={{ mb: 3 }}>
          <Paper sx={{ p: 3, bgcolor: 'background.paper' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                <FiThermometer style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Solar Corona Temperature
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Last 24 Hours
              </Typography>
            </Box>
            <Box sx={{ height: 300, position: 'relative' }}>
              {loading ? (
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  alignItems: 'center', 
                  height: '100%',
                  position: 'absolute',
                  width: '100%',
                  zIndex: 1
                }}>
                  <CircularProgress />
                </Box>
              ) : null}
              <Fade in={!loading} timeout={500}>
                <Box sx={{ height: '100%', position: 'relative', zIndex: 0 }}>
                  <Line
                    data={temperatureData}
                    options={{
                      ...chartOptions,
                      scales: {
                        ...chartOptions.scales,
                        y: {
                          ...chartOptions.scales.y,
                          min: 4000,
                          max: 10000,
                          title: {
                            display: true,
                            text: 'Temperature (K)',
                            color: theme.palette.warning.main,
                          },
                        },
                      },
                      plugins: {
                        ...chartOptions.plugins,
                        tooltip: {
                          ...chartOptions.plugins.tooltip,
                          callbacks: {
                            label: (context) => {
                              return `${context.dataset.label}: ${context.raw} K`;
                            },
                          },
                        },
                      },
                    }}
                  />
                </Box>
              </Fade>
            </Box>
          </Paper>
        </Grid>

        {/* CME Probability Graph */}
        <Grid item xs={12} sx={{ mb: 3 }}>
          <Paper sx={{ p: 3, bgcolor: 'background.paper' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                <FiActivity style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                CME Probability
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Real-time Analysis
              </Typography>
            </Box>
            <Box sx={{ height: 300, position: 'relative' }}>
              {loading ? (
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  alignItems: 'center', 
                  height: '100%',
                  position: 'absolute',
                  width: '100%',
                  zIndex: 1
                }}>
                  <CircularProgress />
                </Box>
              ) : null}
              <Fade in={!loading} timeout={500}>
                <Box sx={{ height: '100%', position: 'relative', zIndex: 0 }}>
                  <Bar
                    data={{
                      labels: cmeData.map((_, index) => `T-${cmeData.length - index}h`).reverse(),
                      datasets: [
                        {
                          label: 'CME Probability',
                          data: cmeData.map(item => Math.round(item.cmeProbability * 100)),
                          backgroundColor: cmeData.map(item => {
                            const prob = item.cmeProbability;
                            return prob > 0.7 
                              ? theme.palette.error.main 
                              : prob > 0.4 
                                ? theme.palette.warning.main 
                                : theme.palette.success.main;
                          }),
                          borderColor: theme.palette.divider,
                          borderWidth: 1,
                        },
                      ],
                    }}
                    options={{
                      ...chartOptions,
                      indexAxis: 'y',
                      scales: {
                        ...chartOptions.scales,
                        x: {
                          ...chartOptions.scales.x,
                          min: 0,
                          max: 100,
                          title: {
                            display: true,
                            text: 'Probability (%)',
                            color: theme.palette.text.secondary,
                          },
                        },
                      },
                      plugins: {
                        ...chartOptions.plugins,
                        tooltip: {
                          ...chartOptions.plugins.tooltip,
                          callbacks: {
                            label: (context) => {
                              return `Probability: ${context.raw}%`;
                            },
                          },
                        },
                      },
                    }}
                  />
                </Box>
              </Fade>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
              <IconButton 
                color="primary" 
                onClick={handleRefresh}
                disabled={loading}
                size="small"
                sx={{ mr: 1 }}
              >
                <FiRefreshCw className={loading ? 'spin' : ''} />
              </IconButton>
            </Box>
          </Paper>
        </Grid>

        {/* Aditya-L1 Instrument Data */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, bgcolor: 'background.paper' }}>
            <Typography variant="h6" gutterBottom>
              <FiInfo style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              Aditya-L1 Instrument Status
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Paper sx={{ p: 2, bgcolor: 'background.default' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Box sx={{ 
                      width: 10, 
                      height: 10, 
                      borderRadius: '50%', 
                      bgcolor: 'success.main',
                      mr: 1
                    }} />
                    <Typography variant="subtitle2">VELC</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Visible Emission Line Coronagraph
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Status: Operational
                  </Typography>
                </Paper>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Paper sx={{ p: 2, bgcolor: 'background.default' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Box sx={{ 
                      width: 10, 
                      height: 10, 
                      borderRadius: '50%', 
                      bgcolor: 'success.main',
                      mr: 1
                    }} />
                    <Typography variant="subtitle2">SUIT</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Solar Ultraviolet Imaging Telescope
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Status: Operational
                  </Typography>
                </Paper>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Paper sx={{ p: 2, bgcolor: 'background.default' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Box sx={{ 
                      width: 10, 
                      height: 10, 
                      borderRadius: '50%', 
                      bgcolor: 'success.main',
                      mr: 1
                    }} />
                    <Typography variant="subtitle2">SoLEXS</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Solar Low Energy X-ray Spectrometer
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Status: Operational
                  </Typography>
                </Paper>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Paper sx={{ p: 2, bgcolor: 'background.default' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Box sx={{ 
                      width: 10, 
                      height: 10, 
                      borderRadius: '50%', 
                      bgcolor: 'success.main',
                      mr: 1
                    }} />
                    <Typography variant="subtitle2">ASPEX</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Aditya Solar wind Particle EXperiment
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Status: Operational
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
            
            <Box sx={{ mt: 2, textAlign: 'right' }}>
              <Button 
                variant="outlined" 
                size="small"
                onClick={() => alert('Opening Aditya-L1 dashboard...')}
              >
                View All Instruments
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EnhancedCMEDetection;
