import React from 'react';
import { Link } from 'react-router-dom';
import { loginWithGoogle, logoutUser } from '../firebase';

export default function Navbar({ user }) {
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginWithGoogle();
      window.location.href = '/dashboard';
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      window.location.href = '/';
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <svg className="w-8 h-8 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
              <rect width="100" height="100" rx="20" fill="#000000"/>
              <path d="M28 70 L28 50 M50 70 L50 35 M72 70 L72 20" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round"/>
            </svg>
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-gray-900">Saproe</Link>
          </div>
          <div className="flex items-center space-x-6">
            <a href="/#how-it-works" className="text-sm font-medium text-gray-500 hover:text-gray-900">How it Works</a>
            <a href="/#features" className="text-sm font-medium text-gray-500 hover:text-gray-900">Features</a>
            <a href="/#pricing" className="text-sm font-medium text-gray-500 hover:text-gray-900">Pricing</a>
            <a href="/#about" className="text-sm font-medium text-gray-500 hover:text-gray-900">About</a>
            {user ? (
              <>
                <Link to="/dashboard" className="text-sm font-semibold text-black hover:text-gray-700">Dashboard</Link>
                <button onClick={handleLogout} className="text-sm font-medium text-gray-500 hover:text-gray-900">Logout</button>
              </>
            ) : (
              <>
                <button onClick={handleLogin} className="text-sm font-semibold text-black hover:text-gray-700 hidden md:block">Log in</button>
                <button onClick={handleLogin} className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-800 shadow-sm transition-all hover:shadow-md">Get Started</button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

