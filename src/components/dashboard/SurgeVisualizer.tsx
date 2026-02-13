'use client';

import { motion } from 'framer-motion';
import type { PricingBreakdown } from '@/types';

interface Props {
  demandMultiplier: number;
  activeRequests: number;
  availableProviders: number;
  pricing: PricingBreakdown | null;
}

export default function SurgeVisualizer({ demandMultiplier, activeRequests, availableProviders, pricing }: Props) {
  const surgeActive = demandMultiplier > 1.0;
  const highSurge = demandMultiplier > 1.5;
  const ratio = availableProviders > 0 ? (activeRequests / availableProviders) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className={`glass rounded-2xl p-6 ${highSurge ? 'surge-glow' : ''}`}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${surgeActive ? 'bg-green-400' : 'bg-blue-400'} animate-pulse`} />
          <h2 className="text-lg font-bold text-white">Surge Status</h2>
        </div>
        {surgeActive && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full font-bold"
          >
            SURGE ACTIVE
          </motion.span>
        )}
      </div>

      {/* Multiplier display */}
      <div className="text-center mb-6">
        <motion.div
          key={demandMultiplier}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className={`text-6xl font-bold font-mono ${
            highSurge ? 'neon-green text-green-400' : surgeActive ? 'text-yellow-400' : 'text-blue-400'
          }`}
        >
          {demandMultiplier.toFixed(1)}x
        </motion.div>
        <p className="text-xs text-gray-400 mt-2">Demand Multiplier</p>
      </div>

      {/* Demand ratio bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>Demand/Supply Ratio</span>
          <span className="font-mono">{ratio.toFixed(2)}</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${
              ratio > 3 ? 'bg-gradient-to-r from-red-500 to-red-400' :
              ratio > 2 ? 'bg-gradient-to-r from-orange-500 to-yellow-400' :
              ratio > 1 ? 'bg-gradient-to-r from-yellow-500 to-green-400' :
              'bg-gradient-to-r from-blue-500 to-cyan-400'
            }`}
            initial={false}
            animate={{ width: `${Math.min(100, (ratio / 4) * 100)}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>0</span>
          <span>1x</span>
          <span>2x</span>
          <span>3x</span>
          <span>4x</span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/5 rounded-xl p-3 text-center">
          <motion.div
            key={activeRequests}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-2xl font-bold text-orange-400 font-mono"
          >
            {activeRequests}
          </motion.div>
          <div className="text-xs text-gray-400 mt-1">Active Requests</div>
        </div>
        <div className="bg-white/5 rounded-xl p-3 text-center">
          <motion.div
            key={availableProviders}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-2xl font-bold text-blue-400 font-mono"
          >
            {availableProviders}
          </motion.div>
          <div className="text-xs text-gray-400 mt-1">Providers</div>
        </div>
      </div>

      {/* Final price highlight */}
      {pricing && (
        <motion.div
          key={pricing.finalPrice}
          initial={{ scale: 0.95, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-6 p-4 rounded-xl bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/20 text-center"
        >
          <div className="text-xs text-gray-400 mb-1">Calculated Price</div>
          <div className="text-3xl font-bold text-white font-mono">
            ₹{pricing.finalPrice.toLocaleString('en-IN')}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
