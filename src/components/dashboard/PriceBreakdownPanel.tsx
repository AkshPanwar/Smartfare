'use client';

import { motion } from 'framer-motion';
import type { PricingBreakdown } from '@/types';
import { useState } from 'react';

interface Props {
  pricing: PricingBreakdown;
}

export default function PriceBreakdownPanel({ pricing }: Props) {
  const [expanded, setExpanded] = useState(true);

  const items = [
    { label: 'Base Price', value: pricing.basePrice, color: 'text-blue-400', icon: '🏷️' },
    { label: 'Distance Fee', value: pricing.distanceFee, color: 'text-cyan-400', icon: '📍' },
    { label: 'Subtotal', value: pricing.basePrice + pricing.distanceFee, color: 'text-gray-300', icon: '➕', isSub: true },
    { label: `Demand Multiplier (${pricing.demandMultiplier}x)`, value: null, color: 'text-green-400', icon: '📈', isMultiplier: true },
    { label: 'After Surge', value: Math.round((pricing.basePrice + pricing.distanceFee) * pricing.demandMultiplier), color: 'text-gray-300', icon: '⚡', isSub: true },
    { label: 'Urgency Premium', value: pricing.urgencyPremium, color: 'text-orange-400', icon: '🔥' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <h2 className="text-lg font-bold text-white">Price Breakdown</h2>
        </div>
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          animate={{ rotate: expanded ? 180 : 0 }}
          className="text-gray-400"
        >
          <path d="M5 8l5 5 5-5" />
        </motion.svg>
      </button>

      <motion.div
        initial={false}
        animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-6 space-y-3">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center justify-between ${item.isSub ? 'border-t border-white/5 pt-2' : ''}`}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm">{item.icon}</span>
                <span className={`text-sm ${item.isSub ? 'text-gray-400 font-medium' : 'text-gray-400'}`}>
                  {item.label}
                </span>
              </div>
              <span className={`font-mono font-bold text-sm ${item.color}`}>
                {item.isMultiplier ? `×${pricing.demandMultiplier}` : `₹${item.value?.toLocaleString('en-IN')}`}
              </span>
            </motion.div>
          ))}

          {/* Final total */}
          <div className="border-t-2 border-purple-500/30 pt-3 mt-3">
            <div className="flex items-center justify-between">
              <span className="text-white font-bold">Final Price</span>
              <motion.span
                key={pricing.finalPrice}
                initial={{ scale: 1.2, color: '#a78bfa' }}
                animate={{ scale: 1, color: '#ffffff' }}
                className="text-xl font-bold font-mono"
              >
                ₹{pricing.finalPrice.toLocaleString('en-IN')}
              </motion.span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
