import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  useTheme
} from '@mui/material';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
} from 'chart.js';
import 'chartjs-adapter-date-fns';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
);

const LiveDataMonitoring = ({ data }) => {
  const theme = useTheme();

  if (!data) {
    return (
      <Box sx={{ width: '100%' }}>
        <LinearProgress />
        <Typography variant="body1" sx={{ mt: 2 }}>Loading live data...</Typography>
      </Box>
    );
  }

  // Process data for charts
  const chartData = {
    labels: data.timestamps || [],
    datasets: [
      {
        label: 'Solar Wind Speed (km/s)',
        data: data.windSpeed || [],
        borderColor: theme.palette.primary.main,
        backgroundColor: 'rgba(25, 118, 210, 0.1)',
        tension: 0.3,
        fill: true,
        yAxisID: 'y',
      },
      {
        label: 'Proton Density (n/cc)',
        data: data.protonDensity || [],
        borderColor: theme.palette.secondary.main,
        backgroundColor: 'rgba(220, 0, 78, 0.1)',
        tension: 0.3,
        fill: true,
        yAxisID: 'y1',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Solar Wind Parameters (Last 24 Hours)',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += context.parsed.y.toFixed(2);
              if (label.includes('Speed')) {
                label += ' km/s';
              } else if (label.includes('Density')) {
                label += ' n/cc';
              }
            }
            return label;
          }
        }
      },
    },
    scales: {
      x: {
        type: 'time',
        time: {
          unit: 'hour',
          tooltipFormat: 'PPpp',
          displayFormats: {
            hour: 'HH:mm'
          }
        },
        title: {
          display: true,
          text: 'Time'
        }
      },
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: 'Wind Speed (km/s)'
        },
        min: 200,
        max: 800
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        title: {
          display: true,
          text: 'Proton Density (n/cc)'
        },
        min: 0,
        max: 10,
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Live Solar Wind Monitoring
      </Typography>
      
      <Grid container spacing={3}>
        {/* Main Chart */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Line data={chartData} options={chartOptions} />
          </Paper>
        </Grid>
        
        {/* Current Values */}
        <Grid item xs={12} md={4}>
          <Grid container spacing={2} direction="column">
            <Grid item>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Current Solar Wind Speed
                  </Typography>
                  <Typography variant="h4" color="primary">
                    {data.currentWindSpeed || 'N/A'} km/s
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Updated: {new Date().toLocaleTimeString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Proton Density
                  </Typography>
                  <Typography variant="h4" color="secondary">
                    {data.currentProtonDensity || 'N/A'} n/cc
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Magnetic Field Strength
                  </Typography>
                  <Typography variant="h4">
                    {data.magneticField || 'N/A'} nT
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Interplanetary Magnetic Field
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default LiveDataMonitoring;
