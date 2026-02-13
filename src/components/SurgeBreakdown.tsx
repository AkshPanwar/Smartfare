'use client';

import { motion } from 'framer-motion';
import type { PricingBreakdownDetailed } from '@/lib/pricing-engine';

interface Props {
  pricing: PricingBreakdownDetailed;
  fairPricingEnabled: boolean;
  onToggleFairPricing: () => void;
}

function TooltipIcon({ text }: { text: string }) {
  return (
    <span className="relative group cursor-help ml-1">
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="inline text-gray-500 hover:text-gray-300 transition-colors">
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 9v5M10 6.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 border border-white/10 text-xs text-gray-300 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl">
        {text}
      </span>
    </span>
  );
}

export default function SurgeBreakdown({ pricing, fairPricingEnabled, onToggleFairPricing }: Props) {
  const rows = [
    { label: 'Base Fare', value: pricing.basePrice, tooltip: 'Standard service charge before any adjustments' },
    { label: 'Distance Fare', value: pricing.distanceFare, tooltip: `₹10/km × ${pricing.distanceFare / 10} km` },
    { label: 'Time Fare', value: pricing.timeFare, tooltip: 'Time-based service component (10% of base)' },
    { label: 'Traffic Adjustment', value: pricing.trafficAdjustment, tooltip: 'Based on current traffic conditions in your area' },
    { label: 'Weather Adjustment', value: pricing.weatherAdjustment, tooltip: 'Weather impact on service availability and travel' },
  ];

  const subtotal = rows.reduce((sum, r) => sum + r.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-purple-400">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
            <path d="M9 14l2 2 4-4" />
          </svg>
          <h3 className="text-sm font-bold text-white">Surge Transparency</h3>
        </div>
        {pricing.fairPricingApplied && (
          <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full">
            Fair Surge Applied
          </span>
        )}
      </div>

      {/* Fare breakdown */}
      <div className="space-y-3 mb-4">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between text-sm">
            <span className="text-gray-400 flex items-center">
              {row.label}
              <TooltipIcon text={row.tooltip} />
            </span>
            <span className="text-gray-200 font-mono">
              {row.value > 0 ? `+₹${row.value}` : '₹0'}
            </span>
          </div>
        ))}
      </div>

      {/* Subtotal */}
      <div className="border-t border-white/5 pt-3 mb-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Subtotal</span>
          <span className="text-gray-200 font-mono">₹{subtotal}</span>
        </div>
      </div>

      {/* Demand Multiplier */}
      <div className="flex items-center justify-between text-sm mb-1">
        <span className="text-gray-400 flex items-center">
          Demand Multiplier
          <TooltipIcon text="Price multiplier based on supply-demand ratio" />
        </span>
        <span className={`font-mono font-bold ${pricing.demandMultiplier > 1.5 ? 'text-orange-400' : pricing.demandMultiplier > 1 ? 'text-yellow-400' : 'text-green-400'}`}>
          ×{pricing.demandMultiplier.toFixed(2)}
          {pricing.fairPricingApplied && (
            <span className="text-xs text-green-400 ml-1">(capped from ×{pricing.originalMultiplier.toFixed(2)})</span>
          )}
        </span>
      </div>

      {pricing.urgencyPremium > 0 && (
        <div className="flex items-center justify-between text-sm mb-1">
          <span className="text-orange-400 flex items-center">
            Urgency Premium
            <TooltipIcon text="Priority routing charge for urgent requests" />
          </span>
          <span className="text-orange-400 font-mono">+₹{pricing.urgencyPremium}</span>
        </div>
      )}

      {/* Final fare */}
      <div className="border-t border-white/10 pt-4 mt-4">
        <div className="flex items-center justify-between">
          <span className="text-white font-bold">Final Fare</span>
          <motion.span
            key={pricing.finalPrice}
            initial={{ scale: 1.1, color: '#a78bfa' }}
            animate={{ scale: 1, color: '#ffffff' }}
            className="text-2xl font-bold font-mono"
          >
            ₹{pricing.finalPrice}
          </motion.span>
        </div>
      </div>

      {/* Fair Pricing Toggle */}
      <div className="mt-5 pt-4 border-t border-white/5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-gray-300 font-medium">Fair Pricing Mode</span>
            <p className="text-xs text-gray-500 mt-0.5">Cap surge at 2x maximum</p>
          </div>
          <motion.button
            onClick={onToggleFairPricing}
            className={`relative w-12 h-6 rounded-full transition-colors ${fairPricingEnabled ? 'bg-green-500' : 'bg-gray-700'}`}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="w-4 h-4 rounded-full bg-white absolute top-1"
              animate={{ left: fairPricingEnabled ? 28 : 4 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
