'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import type { HeatmapZone } from '@/types/booking';
import { getZoneDemandData, getTimeSeed } from '@/lib/mockData';

const HeatmapComponent = dynamic(() => import('@/components/Heatmap'), { ssr: false });

export default function HeatmapPage() {
  const [zones, setZones] = useState<HeatmapZone[]>([]);
  const [selectedZone, setSelectedZone] = useState<HeatmapZone | null>(null);
  const [secondsUntilRefresh, setSecondsUntilRefresh] = useState(30);
  const [lastUpdated, setLastUpdated] = useState('');
  const initializedRef = useRef(false);

  const refreshData = useCallback(() => {
    const seed = getTimeSeed();
    const data = getZoneDemandData(seed);
    setZones(data);
    setLastUpdated(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  }, []);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    refreshData();
  }, [refreshData]);

  // 30-second refresh
  useEffect(() => {
    const interval = setInterval(refreshData, 30000);
    return () => clearInterval(interval);
  }, [refreshData]);

  // Countdown
  useEffect(() => {
    const tick = () => setSecondsUntilRefresh(30 - (Math.floor(Date.now() / 1000) % 30));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleZoneClick = useCallback((zone: HeatmapZone) => {
    setSelectedZone(zone);
  }, []);

  const summaryStats = {
    highDemand: zones.filter(z => z.demandLevel === 'high').length,
    medDemand: zones.filter(z => z.demandLevel === 'medium').length,
    lowDemand: zones.filter(z => z.demandLevel === 'low').length,
    avgSurge: zones.length > 0
      ? (zones.reduce((s, z) => s + z.surgeMultiplier, 0) / zones.length).toFixed(2)
      : '1.00',
  };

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
            <span className="hidden sm:block text-xs text-gray-500 border-l border-white/10 pl-3 ml-1">Surge Heatmap</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-xs text-gray-400 hover:text-white transition-colors">Dashboard</Link>
            <Link href="/admin" className="text-xs text-gray-400 hover:text-white transition-colors">Admin</Link>
            <div className="flex items-center gap-1.5 px-2.5 py-1 glass rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[10px] text-gray-400">Live data • {secondsUntilRefresh}s</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'High Demand Zones', value: summaryStats.highDemand, color: 'text-red-400' },
            { label: 'Medium Demand', value: summaryStats.medDemand, color: 'text-yellow-400' },
            { label: 'Low Demand', value: summaryStats.lowDemand, color: 'text-green-400' },
            { label: 'Avg Surge', value: `${summaryStats.avgSurge}x`, color: 'text-purple-400' },
          ].map(stat => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-xl p-4 text-center"
            >
              <p className={`text-2xl font-bold font-mono ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2">
            {zones.length > 0 && (
              <HeatmapComponent zones={zones} onZoneClick={handleZoneClick} />
            )}
            <p className="text-xs text-gray-600 text-center mt-3">
              Demand data refreshes every 30 seconds. {lastUpdated && `Last updated: ${lastUpdated}`}
            </p>
          </div>

          {/* Zone Detail Panel */}
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              {selectedZone ? (
                <motion.div
                  key={selectedZone.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-white">{selectedZone.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      selectedZone.demandLevel === 'high' ? 'bg-red-500/20 text-red-400' :
                      selectedZone.demandLevel === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {selectedZone.demandLevel.toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Current Surge Multiplier</p>
                      <p className={`text-3xl font-bold font-mono ${
                        selectedZone.surgeMultiplier > 1.8 ? 'text-red-400' :
                        selectedZone.surgeMultiplier > 1.3 ? 'text-yellow-400' :
                        'text-green-400'
                      }`}>
                        x{selectedZone.surgeMultiplier.toFixed(2)}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/5 rounded-lg p-3">
                        <p className="text-xs text-gray-500">Active Requests</p>
                        <p className="text-lg font-bold text-orange-400 font-mono">{selectedZone.activeRequests}</p>
                      </div>
                      <div className="bg-white/5 rounded-lg p-3">
                        <p className="text-xs text-gray-500">Providers</p>
                        <p className="text-lg font-bold text-blue-400 font-mono">{selectedZone.availableProviders}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 mb-1">Estimated Price Range</p>
                      <p className="text-sm text-gray-300 font-mono">
                        ₹{Math.round(400 * selectedZone.surgeMultiplier)} — ₹{Math.round(700 * selectedZone.surgeMultiplier)}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">Based on service type and distance</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 mb-1">Demand Level</p>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${
                            selectedZone.demandLevel === 'high' ? 'bg-red-500' :
                            selectedZone.demandLevel === 'medium' ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}
                          initial={{ width: '0%' }}
                          animate={{ width: selectedZone.demandLevel === 'high' ? '90%' : selectedZone.demandLevel === 'medium' ? '55%' : '25%' }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <div className="text-4xl mb-3">📍</div>
                  <p className="text-gray-400 text-sm">Click on a zone on the map to view details</p>
                  <p className="text-gray-600 text-xs mt-2">15 zones across Delhi/NCR</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Zone list */}
            <div className="glass rounded-2xl p-4 max-h-[400px] overflow-y-auto">
              <h3 className="text-sm font-bold text-white mb-3">All Zones</h3>
              <div className="space-y-2">
                {zones.map(zone => (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all hover:bg-white/5 ${
                      selectedZone?.id === zone.id ? 'bg-white/10 border border-purple-500/30' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        zone.demandLevel === 'high' ? 'bg-red-400' :
                        zone.demandLevel === 'medium' ? 'bg-yellow-400' :
                        'bg-green-400'
                      }`} />
                      <span className="text-xs text-gray-300">{zone.name}</span>
                    </div>
                    <span className={`text-xs font-mono font-bold ${
                      zone.surgeMultiplier > 1.8 ? 'text-red-400' :
                      zone.surgeMultiplier > 1.3 ? 'text-yellow-400' :
                      'text-green-400'
                    }`}>
                      x{zone.surgeMultiplier.toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
