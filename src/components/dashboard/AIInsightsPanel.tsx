'use client';

import { motion } from 'framer-motion';
import type { PricingBreakdown } from '@/types';

interface Props {
  pricing: PricingBreakdown | null;
  demandMultiplier: number;
}

export default function AIInsightsPanel({ pricing, demandMultiplier }: Props) {
  if (!pricing) return null;

  const trendUp = demandMultiplier >= 1.3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
        <h2 className="text-lg font-bold text-white">AI Insights</h2>
      </div>

      {/* Confidence Score */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400">Prediction Confidence</span>
          <motion.span
            key={pricing.confidenceScore}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-sm font-bold text-purple-400 font-mono"
          >
            {pricing.confidenceScore}%
          </motion.span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-full"
            initial={false}
            animate={{ width: `${pricing.confidenceScore}%` }}
            transition={{ duration: 0.8 }}
          />
        </div>
      </div>

      {/* Trend indicator */}
      <div className="mb-5 p-3 bg-white/5 rounded-xl">
        <div className="flex items-center gap-2 mb-1">
          <motion.span
            animate={{ y: trendUp ? [-2, 2, -2] : [2, -2, 2] }}
            transition={{ duration: 1, repeat: Infinity }}
            className={`text-lg ${trendUp ? 'text-green-400' : 'text-blue-400'}`}
          >
            {trendUp ? '↗' : '→'}
          </motion.span>
          <span className="text-xs font-semibold text-gray-300">
            {trendUp ? 'Upward Demand Trend' : 'Stable Demand'}
          </span>
        </div>
        <span className="text-xs text-gray-500">
          {trendUp
            ? 'Demand is trending above normal levels'
            : 'Market conditions are balanced'}
        </span>
      </div>

      {/* Insight text */}
      <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl mb-4">
        <div className="flex items-start gap-2">
          <span className="text-sm mt-0.5">🧠</span>
          <motion.p
            key={pricing.insight}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-gray-300 leading-relaxed"
          >
            {pricing.insight}
          </motion.p>
        </div>
      </div>

      {/* Analytics badges */}
      <div className="flex flex-wrap gap-2">
        {[
          { label: `${pricing.demandRatio.toFixed(1)} D/S Ratio`, color: 'bg-blue-500/20 text-blue-400' },
          { label: pricing.surgeActive ? 'Surge On' : 'Normal', color: pricing.surgeActive ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400' },
          { label: `${pricing.confidenceScore}% Conf`, color: 'bg-purple-500/20 text-purple-400' },
        ].map((badge, i) => (
          <motion.span
            key={`${badge.label}-${i}`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${badge.color}`}
          >
            {badge.label}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
