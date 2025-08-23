import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  FiActivity, 
  FiAlertTriangle, 
  FiSun, 
  FiWind, 
  FiAlertOctagon,
  FiInfo,
  FiTrendingUp,
  FiGrid,
  FiAlertCircle,
  FiClock,
  FiBarChart2
} from 'react-icons/fi';

// Import CME Detection component
import CMEDetection from '../components/cme/CMEDetection';

// Default chart options
const defaultChartOptions = {
  chart: {
    type: 'area',
    height: 350,
    zoom: { enabled: false },
    background: 'transparent',
    foreColor: '#9CA3AF',
    toolbar: { show: false },
    animations: {
      enabled: true,
      easing: 'easeinout',
      speed: 800
    }
  },
  colors: ['#3B82F6', '#10B981', '#F59E0B'],
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth', width: 2 },
  xaxis: {
    type: 'category',
    categories: Array.from({length: 24}, (_, i) => `${i}:00`),
    labels: { 
      style: { 
        colors: '#9CA3AF' 
      } 
    }
  },
  yaxis: { 
    labels: { 
      style: { 
        colors: '#9CA3AF' 
      } 
    } 
  },
  tooltip: {
    theme: 'dark',
    y: { 
      formatter: (val) => `${val} km/s` 
    }
  },
  grid: {
    borderColor: '#374151',
    strokeDashArray: 4,
    xaxis: { 
      lines: { 
        show: true 
      } 
    },
    yaxis: { 
      lines: { 
        show: true 
      } 
    }
  }
};

const Dashboard = () => {
  const { currentUser } = useAuth();
  const location = useLocation();

  // Navigation items
  const navItems = [
    { name: 'Dashboard', icon: <FiGrid />, path: '/dashboard' },
    { name: 'CME Detection', icon: <FiAlertCircle />, path: '/dashboard/cme-detection' },
    { name: 'Solar Weather', icon: <FiSun />, path: '/dashboard/weather' },
    { name: 'Alerts', icon: <FiAlertTriangle />, path: '/dashboard/alerts' },
    { name: 'Activity', icon: <FiActivity />, path: '/dashboard/activity' },
  ];

  // Solar activity state
  const [solarActivity] = useState({
    flares: { 
      count: 3, 
      lastUpdated: new Date(), 
      level: 'M2.1' 
    },
    cme: { 
      count: 1, 
      lastUpdated: new Date(),
      status: 'Active'
    },
    wind: {
      speed: 420,
      density: 5.2,
      temperature: 120000
    },
    kpIndex: 3.7
  });
  const location = useLocation();
  
  // Solar activity state
  const [solarActivity] = useState({
    flares: { 
      count: 3, 
      lastUpdated: new Date(), 
      level: 'M2.1' 
    },
    cme: { 
      count: 1, 
      lastUpdated: new Date(), 
      type: 'Halo CME' 
    },
    sunspots: { 
      count: 12, 
      lastUpdated: new Date(), 
      region: 'AR2845' 
    },
    solarWind: {
      speed: 450, // km/s
      density: 5.2, // p/cc
      temperature: 150000, // K
      bz: 2.1, // nT
      lastUpdated: new Date()
    },
    alerts: [
      { 
        id: 1, 
        type: 'warning', 
        message: 'Increased solar wind speed detected', 
        time: '10:23 AM', 
        source: 'SWIS-ASPEX' 
      },
      { 
        id: 2, 
        type: 'alert', 
        message: 'CME detected - Possible impact in 48-72 hours', 
        time: '08:45 AM', 
        source: 'Aditya-L1' 
      },
      { 
        id: 3, 
        type: 'info', 
        message: 'Solar flare class M2.1 detected', 
        time: 'Yesterday', 
        source: 'SDO/AIA' 
      }
    ]
  const formatDate = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800/50 backdrop-blur-sm border-r border-gray-700 flex-shrink-0">
        <div className="p-4 border-b border-gray-700">
          <h1 className="text-xl font-bold text-white">AstroGrid</h1>
          <p className="text-sm text-gray-400">Space Weather Dashboard</p>
        </div>
        <nav className="mt-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center px-6 py-3 text-sm font-medium ${
                location.pathname === item.path
                  ? 'bg-blue-900/30 text-blue-400 border-r-4 border-blue-500'
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>
        
        {/* User Profile */}
        <div className="absolute bottom-0 w-64 p-4 border-t border-gray-700">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
              {currentUser?.email?.charAt(0).toUpperCase()}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-white">{currentUser?.email}</p>
              <button 
                className="text-xs text-gray-400 hover:text-white"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="cme-detection" element={<CMEDetection />} />
          <Route 
            path="/" 
            element={
              <div className="p-8">
                <h1 className="text-2xl font-bold mb-6">Space Weather Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {/* Solar Flares Card */}
                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border-l-4 border-yellow-500">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm font-medium">Solar Flares</p>
                        <div className="flex items-center mt-2">
                          <FiSun className="w-6 h-6 text-yellow-500 mr-2" />
                          <span className="text-2xl font-bold">{solarActivity.flares.count}</span>
                          <span className="ml-2 text-sm text-yellow-500">{solarActivity.flares.level}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Last updated</p>
                        <p className="text-sm">{formatDate(solarActivity.flares.lastUpdated)}</p>
                      </div>
                    </div>
                  </div>

                  {/* CME Status Card */}
                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border-l-4 border-purple-500">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm font-medium">CME Detection</p>
                        <div className="flex items-center mt-2">
                          <FiAlertCircle className="w-6 h-6 text-purple-500 mr-2" />
                          <span className="text-2xl font-bold">{solarActivity.cme.count}</span>
                          <span className="ml-2 text-sm text-purple-400">{solarActivity.cme.status}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Last detected</p>
                        <p className="text-sm">{formatDate(solarActivity.cme.lastUpdated)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Solar Wind Card */}
                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border-l-4 border-blue-500">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm font-medium">Solar Wind</p>
                        <div className="flex items-center mt-2">
                          <FiWind className="w-6 h-6 text-blue-400 mr-2" />
                          <span className="text-2xl font-bold">{solarActivity.wind.speed}</span>
                          <span className="ml-1 text-sm text-gray-400">km/s</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Density</p>
                        <p className="text-sm">{solarActivity.wind.density} p/cc</p>
                      </div>
                    </div>
                  </div>
              <div key={alert.id} className="flex items-start p-4 bg-gray-700/50 rounded-lg">
                <div className="mt-1">
                  {getAlertIcon(alert.type)}
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium">{alert.message}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Source: {alert.source} • {alert.time}
                  </p>
                </div>
                <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                  View
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <button className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center mx-auto">
              View All Alerts
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Wrap Dashboard with BrowserRouter in App.js or index.js
// Example in App.js:
/*
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/dashboard/*" element={<Dashboard />} />
        {/* Other routes */}
      </Routes>
    </Router>
  );
}
*/

export default Dashboard;
