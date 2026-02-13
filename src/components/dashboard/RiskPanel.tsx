'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const risks = [
  {
    title: 'Price Sensitivity',
    severity: 'medium',
    icon: '💰',
    description: 'Consumers may resist dynamic pricing during high-surge periods.',
    mitigation: 'Surge cap at 2.5x maximum with full price transparency and breakdown shown to users before confirmation.',
  },
  {
    title: 'Artificial Demand Spikes',
    severity: 'low',
    icon: '📊',
    description: 'Bot activity or coordinated requests could inflate demand artificially.',
    mitigation: 'Historical smoothing algorithms and anomaly detection flag unusual patterns for review before pricing adjustments.',
  },
  {
    title: 'Provider Gaming',
    severity: 'low',
    icon: '🎮',
    description: 'Providers might go offline strategically to trigger surge pricing.',
    mitigation: 'Behavioral pattern analysis with provider reliability scores and penalties for suspicious offline patterns.',
  },
];

const severityColors: Record<string, string> = {
  high: 'border-red-500/30 bg-red-500/5',
  medium: 'border-orange-500/30 bg-orange-500/5',
  low: 'border-green-500/30 bg-green-500/5',
};

const severityBadge: Record<string, string> = {
  high: 'bg-red-500/20 text-red-400',
  medium: 'bg-orange-500/20 text-orange-400',
  low: 'bg-green-500/20 text-green-400',
};

export default function RiskPanel() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
        <h2 className="text-lg font-bold text-white">Risk Mitigation</h2>
      </div>

      <div className="space-y-3">
        {risks.map((risk, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
          >
            <button
              onClick={() => setExpanded(expanded === i ? null : i)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${severityColors[risk.severity]} hover:bg-white/5`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{risk.icon}</span>
                  <span className="text-sm font-semibold text-white">{risk.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${severityBadge[risk.severity]}`}>
                    {risk.severity.toUpperCase()}
                  </span>
                  <motion.svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    animate={{ rotate: expanded === i ? 180 : 0 }}
                    className="text-gray-400"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </motion.svg>
                </div>
              </div>
            </button>

            <AnimatePresence>
              {expanded === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 py-3 space-y-2">
                    <p className="text-xs text-gray-400">{risk.description}</p>
                    <div className="p-3 bg-green-500/5 border border-green-500/20 rounded-lg">
                      <span className="text-xs font-bold text-green-400 block mb-1">Mitigation:</span>
                      <span className="text-xs text-gray-300">{risk.mitigation}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
