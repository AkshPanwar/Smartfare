'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  { label: 'User Request', icon: '📱', desc: 'Service request initiated' },
  { label: 'Data Collection', icon: '📊', desc: 'Market signals gathered' },
  { label: 'Demand Analysis', icon: '🧠', desc: 'AI demand assessment' },
  { label: 'Price Calculation', icon: '⚙️', desc: 'Dynamic pricing formula' },
  { label: 'Price Breakdown', icon: '💰', desc: 'Transparent display' },
  { label: 'Confirmation', icon: '✅', desc: 'User accepts price' },
  { label: 'Provider Match', icon: '🤝', desc: 'Optimal assignment' },
  { label: 'Delivery', icon: '🏠', desc: 'Service completed' },
  { label: 'Feedback Loop', icon: '🔄', desc: 'Continuous learning' },
];

export default function ArchitectureSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 px-4 relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-blue-400 tracking-wider uppercase">System Architecture</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            How{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">SmartFare</span>
            {' '}Works
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            End-to-end intelligent pricing pipeline from request to delivery.
          </p>
        </motion.div>

        {/* Flow diagram */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                <div className="glass rounded-2xl p-6 text-center node-glow card-hover relative z-10">
                  <motion.div
                    className="text-3xl mb-3"
                    animate={isInView ? { y: [0, -5, 0] } : {}}
                    transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                  >
                    {step.icon}
                  </motion.div>
                  <div className="text-sm font-bold text-white mb-1">{step.label}</div>
                  <div className="text-xs text-gray-400">{step.desc}</div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-xs font-bold text-white">
                    {i + 1}
                  </div>
                </div>
                {/* Arrow indicator for non-last items on desktop */}
                {i < steps.length - 1 && i % 3 !== 2 && (
                  <motion.div
                    className="hidden md:block absolute top-1/2 -right-3 z-20"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" className="text-purple-400">
                      <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pricing formula display */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 glass rounded-2xl p-8 text-center"
        >
          <h3 className="text-sm font-semibold text-purple-400 tracking-wider uppercase mb-4">Pricing Formula</h3>
          <div className="text-lg md:text-2xl font-mono text-white">
            <span className="text-purple-400">Final Price</span>
            {' = ('}
            <span className="text-blue-400">Base</span>
            {' + '}
            <span className="text-cyan-400">Distance</span>
            {') × '}
            <span className="text-green-400">Demand</span>
            {' + '}
            <span className="text-orange-400">Urgency</span>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
            {[
              { label: 'Base: ₹400-700', color: 'bg-blue-500/20 text-blue-400' },
              { label: 'Distance: ₹10/km', color: 'bg-cyan-500/20 text-cyan-400' },
              { label: 'Demand: 1.0-2.5x', color: 'bg-green-500/20 text-green-400' },
              { label: 'Urgency: +₹150', color: 'bg-orange-500/20 text-orange-400' },
            ].map((tag, i) => (
              <span key={i} className={`px-3 py-1 rounded-full ${tag.color}`}>{tag.label}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
