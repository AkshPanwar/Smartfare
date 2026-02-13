'use client';

import { motion } from 'framer-motion';
import { SERVICES } from '@/lib/pricing-engine';

interface Props {
  serviceId: string;
  setServiceId: (id: string) => void;
  distance: number;
  setDistance: (d: number) => void;
  isUrgent: boolean;
  setIsUrgent: (u: boolean) => void;
  activeRequests: number;
  setActiveRequests: (n: number) => void;
  availableProviders: number;
  setAvailableProviders: (n: number) => void;
  demoMode: boolean;
}

export default function PricingCalculator({
  serviceId, setServiceId,
  distance, setDistance,
  isUrgent, setIsUrgent,
  activeRequests, setActiveRequests,
  availableProviders, setAvailableProviders,
  demoMode,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
        <h2 className="text-lg font-bold text-white">Live Pricing Calculator</h2>
      </div>

      {/* Service selector */}
      <div className="mb-5">
        <label className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">Service Type</label>
        <div className="grid grid-cols-2 gap-2">
          {SERVICES.slice(0, 6).map(s => (
            <motion.button
              key={s.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setServiceId(s.id)}
              className={`p-3 rounded-xl text-left transition-all ${
                serviceId === s.id
                  ? 'bg-purple-600/30 border border-purple-500/50'
                  : 'glass hover:bg-white/5'
              }`}
            >
              <span className="text-lg">{s.icon}</span>
              <div className="text-xs text-gray-300 mt-1 font-medium">{s.name}</div>
              <div className="text-xs text-gray-500">₹{s.basePrice}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Distance slider */}
      <div className="mb-5">
        <div className="flex justify-between items-center mb-2">
          <label className="text-xs text-gray-400 uppercase tracking-wider">Distance</label>
          <motion.span
            key={distance}
            initial={{ scale: 1.3, color: '#a78bfa' }}
            animate={{ scale: 1, color: '#e2e8f0' }}
            className="text-sm font-bold font-mono"
          >
            {distance} km
          </motion.span>
        </div>
        <input
          type="range"
          min="0"
          max="20"
          value={distance}
          onChange={e => setDistance(Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>0 km</span>
          <span>20 km</span>
        </div>
      </div>

      {/* Urgency toggle */}
      <div className="mb-5">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-xs text-gray-400 uppercase tracking-wider block">Urgency</label>
            <span className="text-xs text-gray-500">Within 2 hours (+₹150)</span>
          </div>
          <motion.button
            onClick={() => setIsUrgent(!isUrgent)}
            className={`relative w-14 h-7 rounded-full transition-colors ${
              isUrgent ? 'bg-orange-500' : 'bg-gray-700'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="w-5 h-5 rounded-full bg-white absolute top-1"
              animate={{ left: isUrgent ? 32 : 4 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </motion.button>
        </div>
        {isUrgent && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-2"
          >
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-orange-500/20 text-orange-400 text-xs rounded-full font-semibold pulse-urgent">
              ⚡ URGENT — Priority Routing Active
            </span>
          </motion.div>
        )}
      </div>

      {/* Supply-demand controls */}
      <div className="border-t border-white/5 pt-5 space-y-4">
        <label className="text-xs text-gray-400 uppercase tracking-wider block">
          Supply & Demand {demoMode && <span className="text-orange-400">(Auto-simulating)</span>}
        </label>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-400">Active Requests</span>
            <motion.span key={activeRequests} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="text-white font-mono font-bold">
              {activeRequests}
            </motion.span>
          </div>
          <input
            type="range"
            min="1"
            max="40"
            value={activeRequests}
            onChange={e => setActiveRequests(Number(e.target.value))}
            disabled={demoMode}
            className="w-full"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-400">Available Providers</span>
            <motion.span key={availableProviders} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="text-white font-mono font-bold">
              {availableProviders}
            </motion.span>
          </div>
          <input
            type="range"
            min="1"
            max="25"
            value={availableProviders}
            onChange={e => setAvailableProviders(Number(e.target.value))}
            disabled={demoMode}
            className="w-full"
          />
        </div>
      </div>
    </motion.div>
  );
}
