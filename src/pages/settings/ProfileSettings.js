import React, { useState } from 'react';
import { FaUser, FaPalette, FaBell, FaDatabase, FaGlobe, FaLock, FaKey, FaUndo } from 'react-icons/fa';

const ProfileSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [darkMode, setDarkMode] = useState(true);
  const [fontSize, setFontSize] = useState('medium');
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    alertThreshold: 1000
  });
  const [dataSettings, setDataSettings] = useState({
    refreshInterval: 30,
    speedUnit: 'km/s',
    distanceUnit: 'km',
    temperatureUnit: 'celsius'
  });
  const [language, setLanguage] = useState('english');
  const [privacy, setPrivacy] = useState({
    dataSharing: false,
    twoFactorAuth: false
  });
  const [apiKey, setApiKey] = useState('');

  const generateApiKey = () => {
    // In a real app, this would generate a secure API key
    const newKey = 'ak_' + Math.random().toString(36).substr(2, 20);
    setApiKey(newKey);
  };

  const resetToDefaults = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      setDarkMode(true);
      setFontSize('medium');
      setNotifications({
        email: true,
        sms: false,
        push: true,
        alertThreshold: 1000
      });
      setDataSettings({
        refreshInterval: 30,
        speedUnit: 'km/s',
        distanceUnit: 'km',
        temperatureUnit: 'celsius'
      });
      setLanguage('english');
      setPrivacy({
        dataSharing: false,
        twoFactorAuth: false
      });
      setApiKey('');
    }
  };

  const renderProfileSection = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <div className="relative">
          <img 
            src="https://via.placeholder.com/100" 
            alt="Profile" 
            className="w-24 h-24 rounded-full border-2 border-blue-500"
          />
          <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-1 rounded-full">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
        <div>
          <h3 className="text-lg font-medium">Upload Profile Picture</h3>
          <p className="text-sm text-gray-400">JPG, GIF or PNG. Max size 2MB</p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input 
            type="text" 
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            defaultValue="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input 
            type="email" 
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            defaultValue="john.doe@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">New Password</label>
          <input 
            type="password" 
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            placeholder="••••••••"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Confirm Password</label>
          <input 
            type="password" 
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            placeholder="••••••••"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
          Update Profile
        </button>
      </div>
    </div>
  );

  const renderAppearanceSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium">Dark Mode</h3>
          <p className="text-sm text-gray-400">Switch between light and dark theme</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input 
            type="checkbox" 
            className="sr-only peer" 
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Font Size</label>
        <div className="flex space-x-4">
          {['Small', 'Medium', 'Large'].map((size) => (
            <button
              key={size}
              onClick={() => setFontSize(size.toLowerCase())}
              className={`px-4 py-2 rounded-md ${
                fontSize === size.toLowerCase() 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderNotificationSection = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="font-medium">Alert Notifications</h3>
        <p className="text-sm text-gray-400">Choose how you want to receive alerts</p>
      </div>

      <div className="space-y-4">
        {[
          { id: 'email', label: 'Email Notifications' },
          { id: 'sms', label: 'SMS Alerts' },
          { id: 'push', label: 'Push Notifications' }
        ].map(({ id, label }) => (
          <div key={id} className="flex items-center justify-between">
            <span>{label}</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={notifications[id]}
                onChange={() => setNotifications(prev => ({
                  ...prev,
                  [id]: !prev[id]
                }))}
              />
              <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        ))}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Alert Threshold (km/s)</label>
        <div className="flex items-center space-x-4">
          <input 
            type="range" 
            min="500" 
            max="2000" 
            step="100"
            value={notifications.alertThreshold}
            onChange={(e) => setNotifications(prev => ({
              ...prev,
              alertThreshold: parseInt(e.target.value)
            }))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <span className="w-16 text-center">{notifications.alertThreshold} km/s</span>
        </div>
        <p className="text-sm text-gray-400 mt-1">
          Notify me when CME speed exceeds this threshold
        </p>
      </div>
    </div>
  );

  const renderDataSection = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">Data Refresh Interval</label>
        <select 
          value={dataSettings.refreshInterval}
          onChange={(e) => setDataSettings(prev => ({
            ...prev,
            refreshInterval: parseInt(e.target.value)
          }))}
          className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
        >
          <option value={10}>10 seconds</option>
          <option value={30}>30 seconds</option>
          <option value={60}>1 minute</option>
          <option value={300}>5 minutes</option>
        </select>
      </div>

      <div>
        <h3 className="font-medium mb-3">Units</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Speed</label>
            <select 
              value={dataSettings.speedUnit}
              onChange={(e) => setDataSettings(prev => ({
                ...prev,
                speedUnit: e.target.value
              }))}
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            >
              <option value="km/s">km/s</option>
              <option value="mph">mph</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Distance</label>
            <select 
              value={dataSettings.distanceUnit}
              onChange={(e) => setDataSettings(prev => ({
                ...prev,
                distanceUnit: e.target.value
              }))}
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            >
              <option value="km">Kilometers (km)</option>
              <option value="au">Astronomical Units (AU)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Temperature</label>
            <select 
              value={dataSettings.temperatureUnit}
              onChange={(e) => setDataSettings(prev => ({
                ...prev,
                temperatureUnit: e.target.value
              }))}
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            >
              <option value="celsius">Celsius (°C)</option>
              <option value="kelvin">Kelvin (K)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLanguageSection = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">Language</label>
        <select 
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
        >
          <option value="english">English</option>
          <option value="hindi">हिंदी (Hindi)</option>
          <option value="spanish">Español (Spanish)</option>
          <option value="french">Français (French)</option>
        </select>
      </div>
      <p className="text-sm text-gray-400">
        More language options coming soon. Contact support to request additional languages.
      </p>
    </div>
  );

  const renderPrivacySection = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Data Sharing</h3>
            <p className="text-sm text-gray-400">Allow anonymous usage data collection</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="sr-only peer" 
              checked={privacy.dataSharing}
              onChange={() => setPrivacy(prev => ({
                ...prev,
                dataSharing: !prev.dataSharing
              }))}
            />
            <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Two-Factor Authentication</h3>
            <p className="text-sm text-gray-400">Add an extra layer of security</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="sr-only peer" 
              checked={privacy.twoFactorAuth}
              onChange={() => setPrivacy(prev => ({
                ...prev,
                twoFactorAuth: !prev.twoFactorAuth
              }))}
            />
            <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-700">
        <h3 className="font-medium mb-2">API Access</h3>
        <p className="text-sm text-gray-400 mb-3">
          Generate an API key to access data programmatically
        </p>
        <div className="flex items-center space-x-2">
          <input 
            type="text" 
            readOnly 
            value={apiKey || '••••••••••••••••••••••••••••••••'}
            className="flex-1 bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white font-mono text-sm"
          />
          <button 
            onClick={generateApiKey}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
          >
            {apiKey ? 'Regenerate' : 'Generate Key'}
          </button>
        </div>
        {apiKey && (
          <p className="text-xs text-yellow-400 mt-2">
            Save this key securely. It will not be shown again.
          </p>
        )}
      </div>
    </div>
  );

  const renderResetSection = () => (
    <div className="space-y-6">
      <div className="bg-yellow-900/30 border border-yellow-800 rounded-lg p-4">
        <h3 className="font-medium text-yellow-400 mb-2">Reset to Default Settings</h3>
        <p className="text-sm text-yellow-200 mb-4">
          This will reset all settings to their default values. This action cannot be undone.
        </p>
        <button
          onClick={resetToDefaults}
          className="flex items-center space-x-2 bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-md text-sm"
        >
          <FaUndo className="w-4 h-4" />
          <span>Reset All Settings</span>
        </button>
      </div>
    </div>
  );

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <FaUser className="mr-2" />, content: renderProfileSection() },
    { id: 'appearance', label: 'Appearance', icon: <FaPalette className="mr-2" />, content: renderAppearanceSection() },
    { id: 'notifications', label: 'Notifications', icon: <FaBell className="mr-2" />, content: renderNotificationSection() },
    { id: 'data', label: 'Data Settings', icon: <FaDatabase className="mr-2" />, content: renderDataSection() },
    { id: 'language', label: 'Language', icon: <FaGlobe className="mr-2" />, content: renderLanguageSection() },
    { id: 'privacy', label: 'Privacy & Security', icon: <FaLock className="mr-2" />, content: renderPrivacySection() },
    { id: 'reset', label: 'Reset Options', icon: <FaUndo className="mr-2" />, content: renderResetSection() },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Profile Settings</h1>
        <p className="text-gray-400 mb-8">
          Customize your dashboard experience as per your needs.
        </p>

        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Sidebar Navigation */}
            <div className="md:w-64 bg-gray-900 p-4">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-900/50 text-blue-400 border border-blue-800/50'
                        : 'text-gray-300 hover:bg-gray-700/50'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6">
              {tabs.find(tab => tab.id === activeTab)?.content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
