'use client';

import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { getAdminData, getDemandTimeData, getTimeSeed } from '@/lib/mockData';
import AdminCharts from '@/components/AdminCharts';

const ADMIN_PASSWORD = 'smartfare2024';

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [stats, setStats] = useState(() => getAdminData(getTimeSeed()));
  const [demandTimeData] = useState(() => getDemandTimeData());
  const [lastUpdated, setLastUpdated] = useState(() =>
    new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  );
  const [refreshing, setRefreshing] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError('');
    } else {
      setError('Invalid password. Try: smartfare2024');
    }
  };

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setStats(getAdminData(Date.now()));
      setLastUpdated(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
      setRefreshing(false);
    }, 500);
  }, []);

  if (!authenticated) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-8 w-full max-w-sm"
        >
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-3">
              SF
            </div>
            <h1 className="text-xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">Enter password to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500/50 transition-colors"
              />
            </div>
            {error && (
              <p className="text-xs text-red-400">{error}</p>
            )}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
            >
              Sign In
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link href="/" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="glass-strong sticky top-0 z-50 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-sm font-bold text-white">
                SF
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                SmartFare
              </span>
            </Link>
            <span className="hidden sm:block text-xs text-gray-500 border-l border-white/10 pl-3 ml-1">Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-xs text-gray-400 hover:text-white transition-colors">Dashboard</Link>
            <Link href="/heatmap" className="text-xs text-gray-400 hover:text-white transition-colors">Heatmap</Link>
            <motion.button
              onClick={handleRefresh}
              disabled={refreshing}
              className="px-4 py-2 glass rounded-lg text-sm text-gray-300 hover:text-white transition-all flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.svg
                width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                animate={refreshing ? { rotate: 360 } : {}}
                transition={refreshing ? { repeat: Infinity, duration: 0.8, ease: 'linear' } : {}}
              >
                <path d="M21 2v6h-6M3 12a9 9 0 0115.36-6.36L21 8M3 22v-6h6M21 12a9 9 0 01-15.36 6.36L3 16" />
              </motion.svg>
              Refresh Data
            </motion.button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Last updated */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Analytics Overview</h1>
          <span className="text-xs text-gray-500">Last updated at: {lastUpdated}</span>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Rides Today', value: stats.totalRidesToday, color: 'text-purple-400', icon: '🚗' },
            { label: 'Revenue Today', value: `₹${stats.revenueToday.toLocaleString('en-IN')}`, color: 'text-green-400', icon: '💰' },
            { label: 'Avg Surge', value: `${stats.avgSurgeMultiplier}x`, color: 'text-yellow-400', icon: '📈' },
            { label: 'Peak Zone', value: stats.peakDemandZone, color: 'text-red-400', icon: '📍', small: true },
            { label: 'Completed %', value: `${stats.rideStatusBreakdown.completed}%`, color: 'text-blue-400', icon: '✅' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{stat.icon}</span>
                <span className="text-xs text-gray-500">{stat.label}</span>
              </div>
              <p className={`${stat.small ? 'text-sm' : 'text-xl'} font-bold font-mono ${stat.color}`}>
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <AdminCharts stats={stats} demandTimeData={demandTimeData} />

        {/* Data note */}
        <div className="text-center mt-8">
          <p className="text-xs text-gray-600">
            Data updates only on page refresh or when &quot;Refresh Data&quot; is clicked. No auto-refresh.
          </p>
        </div>
      </div>
    </div>
  );
}
