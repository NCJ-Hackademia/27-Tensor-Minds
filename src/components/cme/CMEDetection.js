import React from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Chip,
  Divider,
  Alert,
  AlertTitle,
  Grid,
  Card,
  CardContent,
  IconButton,
  Tooltip,
  useTheme
} from '@mui/material';
// Icons replaced with text placeholders
const WarningIcon = () => <span>⚠️</span>;
const ErrorIcon = () => <span>❌</span>;
const InfoIcon = () => <span>ℹ️</span>;
const NotificationsIcon = () => <span>🔔</span>;
const TimelineIcon = () => <span>📈</span>;
const PublicIcon = () => <span>🌐</span>;
const SpeedIcon = () => <span>⚡</span>;
const RefreshIcon = () => <span>🔄</span>;

const CMEDetection = ({ alerts = [], onRefresh }) => {
  const theme = useTheme();

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning':
        return <WarningIcon color="warning" />;
      case 'critical':
        return <ErrorIcon color="error" />;
      case 'info':
      default:
        return <InfoIcon color="info" />;
    }
  };

  const getSeverityColor = (type) => {
    switch (type) {
      case 'warning':
        return 'warning';
      case 'critical':
        return 'error';
      case 'info':
      default:
        return 'info';
    }
  };

  const getAlertTitle = (type) => {
    switch (type) {
      case 'warning':
        return 'Warning';
      case 'critical':
        return 'Critical Alert';
      case 'info':
      default:
        return 'Information';
    }
  };

  // Group alerts by date
  const todayAlerts = alerts.filter(alert => {
    const alertDate = new Date(alert.timestamp).toDateString();
    const today = new Date().toDateString();
    return alertDate === today;
  });

  const olderAlerts = alerts.filter(alert => {
    const alertDate = new Date(alert.timestamp).toDateString();
    const today = new Date().toDateString();
    return alertDate !== today;
  });

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          CME Detection & Alerts
        </Typography>
        <Tooltip title="Refresh Data">
          <IconButton onClick={onRefresh} color="primary">
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {alerts.length === 0 ? (
        <Alert 
          severity="info" 
          icon={<NotificationsIcon fontSize="inherit" />}
          sx={{ mb: 3 }}
        >
          <AlertTitle>No CME Events Detected</AlertTitle>
          No coronal mass ejections have been detected in the past 24 hours.
        </Alert>
      ) : (
        <>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <WarningIcon color="warning" sx={{ mr: 1 }} />
                    <Typography variant="h6">Active Alerts</Typography>
                  </Box>
                  <Typography variant="body2" color="textSecondary" paragraph>
                    {todayAlerts.length} alert{todayAlerts.length !== 1 ? 's' : ''} today
                  </Typography>
                  {todayAlerts.length > 0 ? (
                    <List dense>
                      {todayAlerts.map((alert, index) => (
                        <React.Fragment key={alert.id || index}>
                          <ListItem>
                            <ListItemIcon>
                              {getAlertIcon(alert.type)}
                            </ListItemIcon>
                            <ListItemText
                              primary={alert.title}
                              secondary={
                                <>
                                  {new Date(alert.timestamp).toLocaleString()}
                                  {alert.direction && ` • ${alert.direction}`}
                                </>
                              }
                            />
                            <ListItemSecondaryAction>
                              <Chip
                                label={getAlertTitle(alert.type)}
                                color={getSeverityColor(alert.type)}
                                size="small"
                                variant="outlined"
                              />
                            </ListItemSecondaryAction>
                          </ListItem>
                          {index < todayAlerts.length - 1 && <Divider variant="inset" component="li" />}
                        </React.Fragment>
                      ))}
                    </List>
                  ) : (
                    <Typography variant="body2" color="textSecondary">
                      No alerts for today.
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <TimelineIcon color="action" sx={{ mr: 1 }} />
                    <Typography variant="h6">CME Statistics</Typography>
                  </Box>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <SpeedIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                        <Typography variant="h6">
                          {alerts.reduce((max, alert) => {
                            const speed = parseFloat(alert.speed) || 0;
                            return speed > max ? speed : max;
                          }, 0).toFixed(0)} km/s
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          Max Speed Detected
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6}>
                      <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <PublicIcon color="secondary" sx={{ fontSize: 40, mb: 1 }} />
                        <Typography variant="h6">
                          {new Set(alerts.map(a => a.direction)).size}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          Different Directions
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {olderAlerts.length > 0 && (
            <>
              <Typography variant="h6" gutterBottom sx={{ mt: 4, mb: 2 }}>
                Older Alerts
              </Typography>
              <Paper>
                <List>
                  {olderAlerts.map((alert, index) => (
                    <React.Fragment key={`old-${alert.id || index}`}>
                      <ListItem>
                        <ListItemIcon>
                          {getAlertIcon(alert.type)}
                        </ListItemIcon>
                        <ListItemText
                          primary={alert.title}
                          secondary={
                            <>
                              {new Date(alert.timestamp).toLocaleString()}
                              {alert.direction && ` • ${alert.direction}`}
                              {alert.speed && ` • ${alert.speed}`}
                            </>
                          }
                        />
                        <ListItemSecondaryAction>
                          <Chip
                            label={getAlertTitle(alert.type)}
                            color={getSeverityColor(alert.type)}
                            size="small"
                            variant="outlined"
                          />
                        </ListItemSecondaryAction>
                      </ListItem>
                      {index < olderAlerts.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </Paper>
            </>
          )}
        </>
      )}
    </Box>
  );
};

export default CMEDetection;
