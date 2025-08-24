import React, { useState, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import './i18n/i18n'; // Import i18n configuration
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout components
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import SpaceBackground from './components/layout/SpaceBackground';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Dashboard from './pages/Dashboard';
import SatellitesList from './pages/satellites/SatellitesListNew';
import SatelliteDetails from './pages/satellites/SatelliteDetails';
import AddSatellite from './pages/satellites/AddSatellite';
import GroundStations from './pages/ground-stations/GroundStations';
import CommandCenter from './pages/command-center/CommandCenter';
import TelemetryData from './pages/telemetry/TelemetryData';
import Operators from './pages/operators/Operators';
import AnomalyTracker from './pages/anomalies/AnomalyTracker';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Profile from './pages/user/Profile';
import Missions from './pages/Missions';
import MissionDetails from './pages/missions/MissionDetails';
import AddMission from './pages/missions/AddMission';

// CME Monitoring Pages
import LiveDataMonitoring from './pages/cme/LiveDataMonitoring';
import CMEDetection from './pages/cme/CMEDetection';
import PredictionAnalysis from './pages/cme/PredictionAnalysis';
import AdityaL1Report from './pages/reports/AdityaL1Report';
import HelpDocumentation from './pages/help/HelpDocumentation';
import ProfileSettings from './pages/settings/ProfileSettings';

// Context
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import './components/layout/SpaceBackground.css';

// Create a dark theme with blue accents
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#2196f3',
      light: '#64b5f6',
      dark: '#1976d2',
    },
    secondary: {
      main: '#7c4dff',
      light: '#b47cff',
      dark: '#3f1dcb',
    },
    background: {
      default: '#0f0c29',
      paper: 'rgba(13, 71, 161, 0.1)',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 500,
      fontSize: '2.5rem',
    },
    h2: {
      fontWeight: 500,
      fontSize: '2rem',
    },
    h3: {
      fontWeight: 500,
      fontSize: '1.75rem',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          padding: '8px 16px',
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          background: 'rgba(13, 71, 161, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 8px 25px rgba(33, 150, 243, 0.2)',
          },
        },
      },
    },
  },
});

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <div className="app-container">
            <SpaceBackground />
            <div className="content-wrapper">
              <Sidebar isOpen={sidebarOpen} onClose={toggleSidebar} />
              <div className="main-content">
                {!['/login', '/register'].includes(window.location.pathname) && (
                  <Navbar onMenuClick={toggleSidebar} />
                )}
                <main className={`content ${['/login', '/register'].includes(window.location.pathname) ? 'pt-0' : ''}`}>
                  <Suspense fallback={
                    <div className="flex items-center justify-center h-full">
                      <div className="text-white">Loading...</div>
                    </div>
                  }>
                    <Routes>
                      <Route path="/login" element={<Login />} />
                      <Route path="/register" element={<Register />} />
                      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                      <Route path="/satellites" element={<ProtectedRoute><SatellitesList /></ProtectedRoute>} />
                      <Route path="/satellites/new" element={<ProtectedRoute><AddSatellite /></ProtectedRoute>} />
                      <Route path="/satellites/:id" element={<ProtectedRoute><SatelliteDetails /></ProtectedRoute>} />
                      <Route path="/ground-stations" element={<ProtectedRoute><GroundStations /></ProtectedRoute>} />
                      <Route path="/command-center" element={<ProtectedRoute><CommandCenter /></ProtectedRoute>} />
                      <Route path="/telemetry" element={<ProtectedRoute><TelemetryData /></ProtectedRoute>} />
                      <Route path="/operators" element={<ProtectedRoute><Operators /></ProtectedRoute>} />
                      <Route path="/anomalies" element={<ProtectedRoute><AnomalyTracker /></ProtectedRoute>} />
                      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                      <Route path="/missions" element={<ProtectedRoute><Missions /></ProtectedRoute>} />
                      <Route path="/missions/new" element={<ProtectedRoute><AddMission /></ProtectedRoute>} />
                      <Route path="/missions/:id" element={<ProtectedRoute><MissionDetails /></ProtectedRoute>} />
                      <Route path="/reports" element={<ProtectedRoute><AdityaL1Report /></ProtectedRoute>} />
                      <Route path="/reports/aditya-l1" element={<ProtectedRoute><AdityaL1Report /></ProtectedRoute>} />
                      <Route path="/help" element={<ProtectedRoute><HelpDocumentation /></ProtectedRoute>} />
                      <Route path="/settings" element={<ProtectedRoute><ProfileSettings /></ProtectedRoute>} />
                      <Route path="*" element={<div className="flex items-center justify-center h-full"><h1 className="text-2xl font-bold text-white">404 - Page Not Found</h1></div>} />
                      {/* CME Monitoring Routes */}
                      <Route path="/live-monitoring" element={<ProtectedRoute><LiveDataMonitoring /></ProtectedRoute>} />
                      <Route path="/cme-detection" element={<ProtectedRoute><CMEDetection /></ProtectedRoute>} />
                      <Route path="/prediction" element={<ProtectedRoute><PredictionAnalysis /></ProtectedRoute>} />
                    </Routes>
                  </Suspense>
                </main>
              </div>
            </div>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
