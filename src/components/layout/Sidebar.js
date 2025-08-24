import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import useRole from '../../hooks/useRole';
import { 
  FiHome, 
  FiUsers, 
  FiFileText, 
  FiSettings, 
  FiLogOut, 
  FiMenu, 
  FiX, 
  FiUser, 
  FiBarChart2, 
  FiMapPin,
  FiHelpCircle,
  FiRefreshCw,
  FiAlertCircle
} from 'react-icons/fi';

const Sidebar = ({ isOpen = true, onClose }) => {
    const { t } = useTranslation();
    const { currentUser, logout } = useAuth();
    const { isAdmin, isEngineer } = useRole();
    const location = useLocation();
    const [activePath, setActivePath] = useState('');

    // Update active path when location changes
    useEffect(() => {
        setActivePath(location.pathname);
    }, [location]);

    const handleLogout = async () => {
        try {
            await logout();
            onClose?.();
        } catch (error) {
            console.error('Failed to log out', error);
        }
    };

    // Close sidebar when route changes
    useEffect(() => {
        onClose?.();
    }, [location, onClose]);

    // If not logged in, don't show sidebar
    if (!currentUser) return null;

    return (
        <div className="relative">
            {/* Mobile overlay */}
            {!isOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                    onClick={onClose}
                />
            )}
            
            <div className={`fixed lg:static inset-y-0 left-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out z-40 w-64 flex flex-col bg-gray-800/95 backdrop-blur-xl border-r border-gray-700/50 h-screen`}>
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
                        <span className="ml-3">{t('sidebar.dashboard')}</span>
                    </NavLink>

                    {/* CME Detection */}
                    <NavLink
                        to="/cme-detection"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiAlertCircle className="w-5 h-5" />
                        <span className="ml-3">{t('sidebar.cmeDetection')}</span>
                    </NavLink>

                    {/* Prediction & AI Analysis */}
                    <NavLink
                        to="/prediction"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiBarChart2 className="w-5 h-5" />
                        <span className="ml-3">{t('sidebar.prediction')}</span>
                    </NavLink>

                    {/* Ground Stations */}
                    <NavLink
                        to="/ground-stations"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiMapPin className="w-5 h-5" />
                        <span className="ml-3">{t('sidebar.groundStations')}</span>
                    </NavLink>

                    {/* Operator Dashboard */}
                    {isAdmin || isEngineer ? (
                        <NavLink
                            to="/operators"
                            className={`flex items-center px-4 py-3 mt-2 rounded-lg transition-all duration-300 ${
                                activePath === '/operators' 
                                    ? 'bg-blue-900/30 text-blue-400 border-l-4 border-blue-500' 
                                    : 'text-gray-300 hover:bg-gray-700/30 hover:text-white'
                            }`}
                        >
                            <FiUsers className="w-5 h-5" />
                            <span className="ml-3">{t('sidebar.operatorDashboard')}</span>
                        </NavLink>
                    ) : null}


                    {/* Reports - Directly links to Aditya L1 Report */}
                    <NavLink
                        to="/reports"
                        className={`flex items-center px-4 py-3 mt-2 rounded-lg transition-all duration-300 ${
                            activePath === '/reports' || activePath === '/reports/aditya-l1'
                                ? 'bg-blue-900/30 text-blue-400 border-l-4 border-blue-500' 
                                : 'text-gray-300 hover:bg-gray-700/30 hover:text-white'
                        }`}
                    >
                        <FiFileText className="w-5 h-5" />
                        <span className="ml-3">{t('sidebar.reports')}</span>
                    </NavLink>

                    {/* Profile Settings */}
                    <NavLink
                        to="/settings"
                        className={`flex items-center px-4 py-3 mt-2 rounded-lg transition-all duration-300 ${
                            activePath === '/settings'
                                ? 'bg-blue-900/30 text-blue-400 border-l-4 border-blue-500' 
                                : 'text-gray-300 hover:bg-gray-700/30 hover:text-white'
                        }`}
                    >
                        <FiUser className="w-5 h-5" />
                        <span className="ml-3">{t('sidebar.profileSettings')}</span>
                    </NavLink>

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-3 mt-2 text-gray-300 rounded-lg hover:bg-red-900/30 hover:text-red-400 transition-all duration-300"
                    >
                        <FiRefreshCw className="w-5 h-5 transform rotate-180" />
                        <span className="ml-3">{t('sidebar.logout')}</span>
                    </button>

                    {/* Help & Documentation */}
                    <NavLink
                        to="/help"
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 ${isActive ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50 rounded-lg' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg'}`
                        }
                    >
                        <FiHelpCircle className="w-5 h-5" />
                        <span className="ml-3">{t('sidebar.help')}</span>
                    </NavLink>
                </nav>
            </div>

            </div>

            <div className="p-4 border-t border-gray-700/50">
                <div className="text-xs text-gray-400">
                    {t('app.title')} {t('app.version')}
                </div>
                {/* Mobile close button */}
                <button 
                    onClick={onClose}
                    className="lg:hidden absolute top-4 right-4 text-gray-400 hover:text-white"
                    aria-label="Close menu"
                >
                    <FiX className="h-6 w-6" />
                </button>
            </div>
        </div>
    );
};

export default Sidebar; 