import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import DatabaseStatus from '../../components/DatabaseStatus';
import StarsBackground from '../../components/StarsBackground';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [resetEmailSent, setResetEmailSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resetLoading, setResetLoading] = useState(false);
    const [showTest, setShowTest] = useState(false);
    const { login, resetPassword } = useAuth();
    const navigate = useNavigate();

    console.log('Login component rendered');

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Login form submitted');
        console.log('Email:', email);
        console.log('Password length:', password.length);

        try {
            setError('');
            setLoading(true);
            console.log('Attempting to log in...');
            const userCredential = await login(email, password);
            console.log('Login successful:', userCredential);
            navigate('/');
        } catch (error) {
            console.error('Login error:', error);
            console.error('Error code:', error.code);
            console.error('Error message:', error.message);

            let errorMessage = 'Failed to log in. Please check your credentials.';
            if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                errorMessage = 'Invalid email or password';
            } else if (error.code === 'auth/configuration-not-found') {
                errorMessage = 'Authentication service is unavailable. Please try again later.';
            } else if (error.code === 'auth/too-many-requests') {
                errorMessage = 'Too many failed login attempts. Please try again later.';
            } else if (error.code === 'auth/network-request-failed') {
                errorMessage = 'Network error. Please check your internet connection.';
            }
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordReset = async (e) => {
        e.preventDefault();
        console.log('Password reset requested for:', email);

        if (!email) {
            setError('Please enter your email address to reset your password');
            return;
        }

        try {
            setResetLoading(true);
            setError('');
            console.log('Sending password reset email...');
            await resetPassword(email);
            console.log('Password reset email sent successfully');
            setResetEmailSent(true);
        } catch (error) {
            console.error('Password reset error:', error);
            console.error('Error code:', error.code);
            console.error('Error message:', error.message);

            let errorMessage = 'Failed to send password reset email';
            if (error.code === 'auth/user-not-found') {
                errorMessage = 'No account found with this email address';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Invalid email address format';
            }
            setError(errorMessage);
        } finally {
            setResetLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 to-gray-800">
            <StarsBackground />
            <div className="w-full max-w-md z-10">
                <div className="backdrop-blur-xl bg-gray-900/30 border border-gray-700/50 p-8 rounded-xl shadow-2xl">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                            AstroGrid
                        </h2>
                        <p className="text-gray-400 mt-2">Sign in to your account</p>
                    </div>

                    <DatabaseStatus />

                    {error && (
                        <div className="bg-red-900/50 border border-red-700/50 text-red-400 px-4 py-3 rounded-lg relative mb-4" role="alert">
                            <span className="block sm:inline">{error}</span>
                        </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="block text-gray-300 text-sm font-medium" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-xl py-3 px-4 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-200"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="block text-gray-300 text-sm font-medium" htmlFor="password">
                                Password
                            </label>
                            <button
                                type="button"
                                onClick={handlePasswordReset}
                                disabled={resetLoading}
                                className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                            >
                                {resetLoading ? 'Sending...' : 'Forgot Password?'}
                            </button>
                        </div>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-xl py-3 px-4 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-200"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-gray-900/50 transition-all duration-200 shadow-lg ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-blue-500/20 hover:-translate-y-0.5'}`}
                        >
                            {loading ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Signing in...
                                </span>
                            ) : 'Sign In'}
                        </button>
                    </div>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-700/50"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-gray-900/30 text-gray-400">New to AstroGrid?</span>
                        </div>
                    </div>

                    <div className="text-center">
                        <Link 
                            to="/register" 
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-xl text-blue-400 hover:text-white hover:bg-blue-900/20 transition-colors duration-200"
                        >
                            Create an account
                        </Link>
                    </div>
                </form>

                {resetEmailSent && (
                    <div className="mt-4 bg-green-900/50 border border-green-700/50 text-green-400 px-4 py-3 rounded relative" role="alert">
                        <span className="block sm:inline">Password reset email sent! Check your inbox.</span>
                    </div>
                )}
                </div>
            </div>
        </div>
    );
};

export default Login; 