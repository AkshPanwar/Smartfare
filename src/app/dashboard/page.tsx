'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES, calculatePrice, calculateDemandMultiplier } from '@/lib/pricing-engine';
import type { PricingBreakdown, Notification } from '@/types';
import PricingCalculator from '@/components/dashboard/PricingCalculator';
import SurgeVisualizer from '@/components/dashboard/SurgeVisualizer';
import ChartsPanel from '@/components/dashboard/ChartsPanel';
import AIInsightsPanel from '@/components/dashboard/AIInsightsPanel';
import RiskPanel from '@/components/dashboard/RiskPanel';
import PriceBreakdownPanel from '@/components/dashboard/PriceBreakdownPanel';
import Link from 'next/link';

export default function DashboardPage() {
  const [serviceId, setServiceId] = useState('cleaning');
  const [distance, setDistance] = useState(5);
  const [isUrgent, setIsUrgent] = useState(false);
  const [activeRequests, setActiveRequests] = useState(15);
  const [availableProviders, setAvailableProviders] = useState(10);
  const [pricing, setPricing] = useState<PricingBreakdown | null>(null);
  const [demoMode, setDemoMode] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const demoRef = useRef(demoMode);

  useEffect(() => { demoRef.current = demoMode; }, [demoMode]);

  const recalculate = useCallback(() => {
    const result = calculatePrice({
      serviceId,
      distance,
      isUrgent,
      activeRequests,
      availableProviders,
    });
    setPricing(result);
  }, [serviceId, distance, isUrgent, activeRequests, availableProviders]);

  useEffect(() => {
    recalculate();
  }, [recalculate]);

  // Demo mode simulation
  useEffect(() => {
    if (!demoMode) return;

    const demoMessages = [
      { message: 'High demand detected in your area!', type: 'surge' as const },
      { message: 'Surge adjusted to maintain provider availability!', type: 'info' as const },
      { message: 'New provider entered the zone — rebalancing prices', type: 'info' as const },
      { message: 'Peak hours approaching — preemptive surge engaged', type: 'warning' as const },
      { message: 'Demand prediction confidence: 92%', type: 'info' as const },
      { message: 'Provider earnings optimized for fair compensation', type: 'info' as const },
    ];

    let msgIndex = 0;
    const interval = setInterval(() => {
      if (!demoRef.current) return;

      const newReqs = Math.floor(Math.random() * 25) + 5;
      const newProviders = Math.floor(Math.random() * 12) + 3;
      setActiveRequests(newReqs);
      setAvailableProviders(newProviders);

      const msg = demoMessages[msgIndex % demoMessages.length];
      const notification: Notification = {
        id: Date.now().toString(),
        message: msg.message,
        type: msg.type,
        timestamp: Date.now(),
      };
      setNotifications(prev => [notification, ...prev].slice(0, 5));
      msgIndex++;
    }, 3000);

    return () => clearInterval(interval);
  }, [demoMode]);

  const demandMultiplier = calculateDemandMultiplier(activeRequests, availableProviders);

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="glass-strong sticky top-0 z-50 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 text-gray-400 hover:text-white"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 5h14M3 10h14M3 15h14" />
              </svg>
            </button>
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-sm font-bold text-white">
                SF
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                SmartFare
              </span>
            </Link>
            <span className="hidden sm:block text-xs text-gray-500 border-l border-white/10 pl-3 ml-1">Pricing Engine v2.0</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Demo Mode Toggle */}
            <motion.button
              onClick={() => setDemoMode(!demoMode)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                demoMode
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/25'
                  : 'glass text-gray-300 hover:text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {demoMode ? '🎤 Demo Live' : '🎤 Demo Mode'}
            </motion.button>

            {/* Status indicator */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 glass rounded-full">
              <span className={`w-2 h-2 rounded-full ${demoMode ? 'bg-orange-400' : 'bg-green-400'} animate-pulse`} />
              <span className="text-xs text-gray-400">{demoMode ? 'Simulating' : 'Live'}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Notifications */}
        <AnimatePresence>
          {notifications.slice(0, 3).map((n) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, x: 100, height: 0 }}
              className="mb-3"
            >
              <div className={`glass rounded-xl px-4 py-3 flex items-center gap-3 ${
                n.type === 'surge' ? 'border-l-4 border-green-400' :
                n.type === 'warning' ? 'border-l-4 border-orange-400' :
                'border-l-4 border-blue-400'
              }`}>
                <span className="text-lg">
                  {n.type === 'surge' ? '⚡' : n.type === 'warning' ? '📈' : '💡'}
                </span>
                <span className="text-sm text-gray-300 flex-1">{n.message}</span>
                <span className="text-xs text-gray-500">
                  {new Date(n.timestamp).toLocaleTimeString()}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Mobile sidebar overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left column - Calculator */}
          <div className="lg:col-span-4 space-y-6">
            <PricingCalculator
              serviceId={serviceId}
              setServiceId={setServiceId}
              distance={distance}
              setDistance={setDistance}
              isUrgent={isUrgent}
              setIsUrgent={setIsUrgent}
              activeRequests={activeRequests}
              setActiveRequests={setActiveRequests}
              availableProviders={availableProviders}
              setAvailableProviders={setAvailableProviders}
              demoMode={demoMode}
            />

            {pricing && <PriceBreakdownPanel pricing={pricing} />}
          </div>

          {/* Center column - Visualizations */}
          <div className="lg:col-span-5 space-y-6">
            <SurgeVisualizer
              demandMultiplier={demandMultiplier}
              activeRequests={activeRequests}
              availableProviders={availableProviders}
              pricing={pricing}
            />
            <ChartsPanel />
          </div>

          {/* Right column - Insights */}
          <div className="lg:col-span-3 space-y-6">
            <AIInsightsPanel pricing={pricing} demandMultiplier={demandMultiplier} />
            <RiskPanel />
          </div>
        </div>
      </div>
    </div>
  );
}
