import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import useRole from '../../hooks/useRole';
import { FiMenu, FiX, FiBell, FiSettings, FiLogOut, FiUser, FiGlobe } from 'react-icons/fi';
import LanguageSelector from '../common/LanguageSelector';

const Navbar = ({ toggleSidebar }) => {
    const { currentUser, logout } = useAuth();
    const { userRole } = useRole();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    // Close dropdown when route changes
    useEffect(() => {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
    }, [location]);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
    const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

    return (
        <nav className="bg-gray-900/80 backdrop-blur-lg border-b border-gray-800 py-3 px-4 fixed top-0 left-0 right-0 z-50">
            <div className="flex items-center justify-between h-16">
                {/* Left side - Logo and Menu Button */}
                <div className="flex items-center">
                    <button 
                        onClick={toggleSidebar}
                        className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 mr-2"
                        aria-label="Toggle menu"
                    >
                        <FiMenu className="h-6 w-6" />
                    </button>
                    
                    <Link to="/" className="ml-2 flex items-center">
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                            AstroGrid
                        </span>
                    </Link>
                </div>

                {/* Right side - Navigation and User Menu */}
                <div className="flex items-center space-x-4">
                    <div className="hidden md:flex items-center text-gray-300">
                        <FiGlobe className="mr-2" />
                        <LanguageSelector />
                    </div>
                    {currentUser ? (
                        <>
                            {/* Notifications */}
                            <button 
                                className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 relative"
                                aria-label="Notifications"
                            >
                                <FiBell className="h-5 w-5" />
                                {notifications.length > 0 && (
                                    <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                                        {notifications.length}
                                    </span>
                                )}
                            </button>

                            {/* User Profile Dropdown */}
                            <div className="relative">
                                <button
                                    onClick={toggleDropdown}
                                    className="flex items-center space-x-2 text-gray-300 hover:text-white focus:outline-none group p-1 rounded-full hover:bg-gray-700 transition-colors duration-200"
                                    aria-expanded={dropdownOpen}
                                    aria-haspopup="true"
                                >
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-white">
                                        {currentUser?.email?.charAt(0).toUpperCase() || 'U'}
                                    </div>
                                    <span className="hidden md:inline text-sm font-medium">{currentUser?.email}</span>
                                    <svg
                                        className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'transform rotate-180' : ''}`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Dropdown Menu */}
                                {dropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-lg shadow-xl overflow-hidden z-50 border border-gray-700">
                                        <div className="px-4 py-3 border-b border-gray-700">
                                            <div className="text-sm font-medium text-white">{currentUser?.email}</div>
                                            <div className="text-xs text-blue-300">{userRole}</div>
                                        </div>
                                        <div className="py-1">
                                            <Link
                                                to="/profile"
                                                className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700/50 transition-colors duration-150"
                                            >
                                                <FiUser className="mr-3 h-5 w-5 text-gray-400" />
                                                Your Profile
                                            </Link>
                                            <Link
                                                to="/settings"
                                                className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700/50 transition-colors duration-150"
                                            >
                                                <FiSettings className="mr-3 h-5 w-5 text-gray-400" />
                                                Settings
                                            </Link>
                                        </div>
                                        <div className="py-1 border-t border-gray-700">
                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center px-4 py-2 text-sm text-red-400 hover:bg-red-900/30 transition-colors duration-150"
                                            >
                                                <FiLogOut className="mr-3 h-5 w-5" />
                                                Sign out
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex space-x-2">
                            <Link
                                to="/login"
                                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors duration-200"
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="px-4 py-2 text-sm font-medium text-white bg-gray-700 hover:bg-gray-600 rounded-md transition-colors duration-200"
                            >
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar; 