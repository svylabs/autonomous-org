import React from 'react';
import Navbar from '../components/Navbar';

export default function Landing({ user }) {
  return (
    <div className="bg-white text-gray-900 font-sans antialiased min-h-screen">
      <Navbar user={user} />

      {/* Hero Section */}
      <main className="bg-gradient-to-br from-indigo-900 via-gray-900 to-black pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pb-40 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
                  Turn customer conversations into <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">product work backed by revenue.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-xl text-gray-300 mx-auto mb-10 leading-relaxed">
                  Saproe analyzes your sales calls, detects the features customers are waiting for, and shows exactly how much revenue those missing features are blocking.
              </p>
              <div className="flex justify-center space-x-4">
                  <a href={`${import.meta.env.VITE_API_URL || ""}/login/google`} className="bg-white text-black px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all">Start Free Trial</a>
              </div>
              <p className="mt-4 text-sm text-gray-400 font-medium">Built for product teams. Integrated with Fathom Video.</p>

              {/* Mock Dashboard Container */}
              <div className="mt-16 relative max-w-5xl mx-auto">
                  <div className="rounded-xl shadow-2xl overflow-hidden border border-gray-800 bg-gray-900 transform transition hover:scale-105 duration-500">
                      <div className="bg-gray-800 border-b border-gray-700 p-4 flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="p-8 text-left">
                          <h3 className="text-white font-bold text-2xl mb-6">Product Priorities</h3>
                          <div className="bg-gray-800 rounded-lg p-6 flex justify-between items-center border border-gray-700">
                              <div>
                                  <h4 className="text-white font-bold text-xl">Enterprise SSO</h4>
                                  <p className="text-gray-400 text-sm mt-1">Last mentioned: Today</p>
                              </div>
                              <div className="text-right">
                                  <p className="text-gray-400 text-sm font-medium">Blocked ARR</p>
                                  <p className="text-blue-400 font-bold text-2xl">$84,000</p>
                              </div>
                          </div>
                          <div className="bg-gray-800 rounded-lg p-6 flex justify-between items-center border border-gray-700 mt-4 opacity-75">
                              <div>
                                  <h4 className="text-white font-bold text-xl">Audit Logs</h4>
                                  <p className="text-gray-400 text-sm mt-1">Last mentioned: Yesterday</p>
                              </div>
                              <div className="text-right">
                                  <p className="text-gray-400 text-sm font-medium">Blocked ARR</p>
                                  <p className="text-blue-400 font-bold text-2xl">$42,000</p>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </main>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-10">Bridge the gap between Sales and Product</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">1. AI Call Extraction</h3>
                    <p className="text-gray-600">Connect Fathom. Saproe automatically listens and extracts missing features.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">2. Intelligent Clustering</h3>
                    <p className="text-gray-600">Saproe merges similar requests into single product initiatives.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">3. Revenue Attribution</h3>
                    <p className="text-gray-600">Rank product backlog by blocked ARR and transcript evidence.</p>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
