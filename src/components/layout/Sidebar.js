import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import useRole from '../../hooks/useRole';
import { 
  FiHome, FiActivity, FiAlertCircle, FiBarChart2, FiCpu, 
  FiMapPin, FiUsers, FiBell, FiClock, FiFileText, 
  FiSettings, FiHelpCircle, FiRadio, FiDatabase, FiTrendingUp
} from 'react-icons/fi';

const Sidebar = () => {
    const { currentUser } = useAuth();
    const { isAdmin, isEngineer } = useRole();

    // If not logged in, don't show sidebar
    if (!currentUser) return null;

    return (
        <div className="bg-gray-800/50 backdrop-blur-xl border-r border-gray-700/50 w-64 flex flex-col">
            <div className="flex-1 overflow-y-auto">
                <nav className="mt-5 px-2 space-y-1">
                    {/* Dashboard */}
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiHome className="w-5 h-5" />
                        <span className="ml-3">Dashboard</span>
                    </NavLink>

                    {/* Live Data Monitoring */}
                    <NavLink
                        to="/live-monitoring"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiActivity className="w-5 h-5" />
                        <span className="ml-3">Live Data Monitoring</span>
                    </NavLink>

                    {/* CME Detection */}
                    <NavLink
                        to="/cme-detection"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiAlertCircle className="w-5 h-5" />
                        <span className="ml-3">CME Detection</span>
                    </NavLink>

                    {/* Prediction & AI Analysis */}
                    <NavLink
                        to="/prediction"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiTrendingUp className="w-5 h-5" />
                        <span className="ml-3">Prediction & AI Analysis</span>
                    </NavLink>

                    {/* Ground Stations */}
                    <NavLink
                        to="/ground-stations"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiMapPin className="w-5 h-5" />
                        <span className="ml-3">Ground Stations</span>
                    </NavLink>

                    {/* Operator Dashboard */}
                    <NavLink
                        to="/operators"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiUsers className="w-5 h-5" />
                        <span className="ml-3">Operator Dashboard</span>
                    </NavLink>

                    {/* Alerts & Notifications */}
                    <NavLink
                        to="/alerts"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiBell className="w-5 h-5" />
                        <span className="ml-3">Alerts & Notifications</span>
                    </NavLink>

                    {/* Historical Data */}
                    <NavLink
                        to="/historical-data"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiClock className="w-5 h-5" />
                        <span className="ml-3">Historical Data</span>
                    </NavLink>

                    {/* Reports */}
                    <NavLink
                        to="/reports"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiFileText className="w-5 h-5" />
                        <span className="ml-3">Reports</span>
                    </NavLink>

                    {/* Settings */}
                    <NavLink
                        to="/settings"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiSettings className="w-5 h-5" />
                        <span className="ml-3">Settings</span>
                    </NavLink>

                    {/* Help & Documentation */}
                    <NavLink
                        to="/help"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiHelpCircle className="w-5 h-5" />
                        <span className="ml-3">Help & Documentation</span>
                    </NavLink>
                </nav>
            </div>

            <div className="p-4 border-t border-gray-700/50">
                <div className="text-xs text-gray-400">
                    AstroGrid v1.0.0
                </div>
            </div>
        </div>
    );
};

export default Sidebar; 