import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Dashboard({ user }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetching, setFetching] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user) return;

    fetch(`${import.meta.env.VITE_API_URL || ''}/api/dashboard`, { credentials: 'include' })
      .then(res => {
        if (!res.ok) throw new Error('Unauthorized');
        return res.json();
      })
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [user]);

  const handleImport = async () => {
    setFetching(true);
    setMessage('');
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/fetch_fathom`, {
        method: 'POST',
        credentials: 'include'
      });
      const result = await res.json();
      if (result.success) {
        setMessage(result.message);
        // Refresh data
        const freshData = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/dashboard`, { credentials: 'include' }).then(r => r.json());
        setData(freshData);
      } else {
        setMessage(result.error || 'Failed to import');
      }
    } catch (e) {
      setMessage('Network error during import');
    }
    setFetching(false);
  };

  if (!user) {
    return <Navigate to="/" />;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar user={user} />

      <div className="max-w-7xl mx-auto p-6 mt-6">

        {message && (
          <div className="mb-4 p-4 rounded-md bg-blue-50 text-blue-800">
            {message}
          </div>
        )}

        <div className="flex justify-between items-end mb-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Product Priorities</h1>
                <p className="text-gray-500 mt-1">Features ranked by revenue blocked in your sales pipeline.</p>
            </div>

            {!user.fathom_connected ? (
            <a href={`${import.meta.env.VITE_API_URL || ""}/login/fathom`} className="bg-black text-white px-5 py-2.5 rounded-lg hover:bg-gray-800 shadow-sm flex items-center space-x-2 transition-colors">
                <span>Connect Fathom</span>
            </a>
            ) : (
            <div className="flex space-x-4 items-center">
                <span className="text-sm text-green-600 flex items-center font-medium bg-green-50 px-3 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                    Listening to Calls
                </span>
                <button onClick={handleImport} disabled={fetching} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 shadow-sm text-sm font-medium transition-colors disabled:opacity-50">
                    {fetching ? 'Importing...' : 'Import Historical Meetings'}
                </button>
            </div>
            )}
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-sm font-medium text-gray-500">Total Blocked ARR</h2>
                <p className="text-4xl font-bold text-gray-900 mt-2">${data?.total_blocked_arr?.toLocaleString()}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-sm font-medium text-gray-500">Features Requested</h2>
                <p className="text-4xl font-bold text-gray-900 mt-2">{data?.clusters?.length || 0}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-sm font-medium text-gray-500">Meetings Processed</h2>
                <p className="text-4xl font-bold text-gray-900 mt-2">--</p>
                <p className="text-xs text-gray-400 mt-1">Available in Team tier</p>
            </div>
        </div>

        {/* Ranked Feature Clusters */}
        <div className="space-y-6">
            {data?.clusters?.length > 0 ? data.clusters.map(cluster => (
            <div key={cluster.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 flex items-center">
                            {cluster.name}
                            {cluster.trend === 'increasing' && (
                            <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                Surging
                            </span>
                            )}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">Last mentioned: {new Date(cluster.last_mentioned).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center space-x-8 text-right">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Blocked ARR</p>
                            <p className="text-2xl font-bold text-gray-900">${cluster.blocked_arr?.toLocaleString()}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Deals</p>
                            <p className="text-2xl font-bold text-gray-900">{cluster.deals_count}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Mentions</p>
                            <p className="text-2xl font-bold text-gray-900">{cluster.mentions}</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-white">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Raw Signals & Evidence</h4>
                    <div className="space-y-4">
                        {cluster.signals.map(signal => (
                        <div key={signal.id} className={`border-l-4 ${signal.is_hard_blocker ? 'border-red-400' : 'border-yellow-400'} pl-4 py-1`}>
                            <div className="flex items-start justify-between">
                                <div>
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 mb-2 mr-2">
                                        Alias: {signal.raw_feature_name}
                                    </span>
                                    {signal.is_hard_blocker ? (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-700 mb-2">
                                        Hard Blocker
                                    </span>
                                    ) : (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-50 text-yellow-700 mb-2">
                                        Nice to have
                                    </span>
                                    )}
                                    <p className="text-sm text-gray-700 italic">"{signal.evidence_quote}"</p>
                                </div>
                                <div className="text-right ml-4">
                                    <p className="text-sm font-semibold text-gray-900">${signal.arr_value?.toLocaleString()}</p>
                                    <p className="text-xs text-gray-400 mt-1">Conf: {Math.round(signal.confidence_score * 100)}%</p>
                                </div>
                            </div>
                        </div>
                        ))}
                    </div>
                </div>
            </div>
            )) : (
            <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-200">
                <h3 className="mt-2 text-sm font-medium text-gray-900">No product signals found</h3>
                <p className="mt-1 text-sm text-gray-500">Connect Fathom to automatically extract blocked revenue from your sales calls.</p>
                {user?.fathom_connected && (
                <div className="mt-6">
                    <button onClick={handleImport} className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-black hover:bg-gray-800">
                        Import Historical Meetings
                    </button>
                </div>
                )}
            </div>
            )}
        </div>
      </div>
    </div>
  );
}
