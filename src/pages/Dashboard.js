import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ReactApexChart from 'react-apexcharts';
import { 
  FiActivity, 
  FiAlertTriangle, 
  FiSun, 
  FiWind, 
  FiAlertOctagon,
  FiInfo,
  FiTrendingUp
} from 'react-icons/fi';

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
  });
  
  // Chart data
  const solarWindData = {
    series: [{
      name: 'Solar Wind Speed',
      data: [420, 430, 448, 470, 460, 450, 455, 460, 465, 470, 475, 480, 485, 490, 495, 500, 505, 500, 495, 490, 485, 480, 475, 470]
    }]
  };
  
  const xRayFluxData = {
    series: [{
      name: 'X-Ray Flux',
      data: [1.2, 1.5, 2.1, 1.8, 2.5, 3.1, 2.8, 2.2, 1.9, 2.4, 2.7, 3.0].map(x => x * 1e-6)
    }]
  };
  
  // Helper functions
  const getAlertIcon = (type) => {
    switch(type) {
      case 'alert': 
        return <FiAlertTriangle className="text-red-500" />;
      case 'warning': 
        return <FiAlertOctagon className="text-yellow-500" />;
      default: 
        return <FiInfo className="text-blue-500" />;
    }
  };
  
  const formatDate = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Solar Activity Dashboard</h1>
          <p className="text-gray-400">Monitoring space weather and solar phenomena in real-time</p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Solar Flares Card */}
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg border-l-4 border-yellow-500">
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

          {/* CME Events Card */}
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">CME Events</p>
                <div className="flex items-center mt-2">
                  <FiAlertTriangle className="w-6 h-6 text-red-500 mr-2" />
                  <span className="text-2xl font-bold">{solarActivity.cme.count}</span>
                  <span className="ml-2 text-sm text-red-400">{solarActivity.cme.type}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Last updated</p>
                <p className="text-sm">{formatDate(solarActivity.cme.lastUpdated)}</p>
              </div>
            </div>
          </div>

          {/* Sunspots Card */}
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Active Sunspots</p>
                <div className="flex items-center mt-2">
                  <FiSun className="w-6 h-6 text-orange-500 mr-2" />
                  <span className="text-2xl font-bold">{solarActivity.sunspots.count}</span>
                  <span className="ml-2 text-sm text-orange-400">{solarActivity.sunspots.region}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Last updated</p>
                <p className="text-sm">{formatDate(solarActivity.sunspots.lastUpdated)}</p>
              </div>
            </div>
          </div>

          {/* Solar Wind Card */}
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Solar Wind</p>
                <div className="flex items-center mt-2">
                  <FiWind className="w-6 h-6 text-blue-500 mr-2" />
                  <span className="text-2xl font-bold">{solarActivity.solarWind.speed}</span>
                  <span className="ml-1 text-sm text-blue-400">km/s</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Last updated</p>
                <p className="text-sm">{formatDate(solarActivity.solarWind.lastUpdated)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Solar Wind Chart */}
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Solar Wind Speed (Last 24h)</h3>
              <FiActivity className="text-blue-500" />
            </div>
            <div className="h-80">
              <ReactApexChart 
                options={{
                  ...defaultChartOptions,
                  yaxis: {
                    ...defaultChartOptions.yaxis,
                    labels: {
                      ...defaultChartOptions.yaxis.labels,
                      formatter: (val) => `${val} km/s`
                    }
                  }
                }} 
                series={solarWindData.series} 
                type="area" 
                height="100%" 
              />
            </div>
          </div>

          {/* X-Ray Flux Chart */}
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">X-Ray Flux (Last 24h)</h3>
              <FiTrendingUp className="text-purple-500" />
            </div>
            <div className="h-80">
              <ReactApexChart 
                options={{
                  ...defaultChartOptions,
                  yaxis: {
                    ...defaultChartOptions.yaxis,
                    labels: {
                      ...defaultChartOptions.yaxis.labels,
                      formatter: (val) => `${val.toExponential(1)} W/m²`
                    }
                  }
                }} 
                series={xRayFluxData.series} 
                type="area" 
                height="100%" 
              />
            </div>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Recent Alerts & Notifications</h3>
            <FiAlertOctagon className="text-red-500" />
          </div>
          <div className="space-y-4">
            {solarActivity.alerts.map(alert => (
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

export default Dashboard;
