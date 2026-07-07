import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ user }) {
  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <svg className="w-8 h-8 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
              <rect width="100" height="100" rx="20" fill="#000000"/>
              <path d="M30 70 L50 30 L70 70 M40 50 L60 50" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-gray-900">Saproe</Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link to="/pricing" className="text-sm font-medium text-gray-500 hover:text-gray-900">Pricing</Link>
            {user ? (
              <>
                <Link to="/dashboard" className="text-sm font-semibold text-black hover:text-gray-700">Dashboard</Link>
                <button onClick={() => {
                  fetch(`${import.meta.env.VITE_API_URL || ''}/api/auth/logout`, { method: 'POST', credentials: 'include' })
                    .then(() => window.location.href = '/');
                }} className="text-sm font-medium text-gray-500 hover:text-gray-900">Logout</button>
              </>
            ) : (
              <>
                <a href={`${import.meta.env.VITE_API_URL || ""}/login/google`} className="text-sm font-semibold text-black hover:text-gray-700 hidden md:block">Log in</a>
                <a href={`${import.meta.env.VITE_API_URL || ""}/login/google`} className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-800 shadow-sm transition-all hover:shadow-md">Get Started</a>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
