'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const problems = [
  {
    icon: '🚫',
    title: 'Service Unavailability',
    fixed: 'Providers leave during peak hours due to low fixed pay',
    smart: 'Dynamic pricing incentivizes providers to stay active during high demand',
  },
  {
    icon: '💸',
    title: 'Worker Compensation Inequity',
    fixed: 'Same pay regardless of conditions, demand, or effort',
    smart: 'Fair surge-based compensation that rewards providers during tough conditions',
  },
  {
    icon: '📉',
    title: 'Revenue Leakage',
    fixed: 'Platform loses 15-25% potential revenue during peak hours',
    smart: 'Algorithmic pricing captures demand surplus while maintaining fairness',
  },
  {
    icon: '⚖️',
    title: 'Market Imbalance',
    fixed: 'No mechanism to balance supply and demand in real-time',
    smart: 'Automated supply-demand equilibrium through price signals',
  },
  {
    icon: '🔍',
    title: 'Lack of Transparency',
    fixed: 'Consumers feel pricing is arbitrary and opaque',
    smart: 'Complete price breakdown showing exactly how each factor affects cost',
  },
];

export default function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="problem" className="py-24 px-4 relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-purple-400 tracking-wider uppercase">The Problem</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Why Fixed Pricing is{' '}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Broken</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Traditional fixed-price platforms create systemic inefficiencies that hurt everyone in the ecosystem.
          </p>
        </motion.div>

        <div className="space-y-6">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass rounded-2xl p-6 card-hover"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="text-4xl">{p.icon}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-3">{p.title}</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 bg-red-500/5 border border-red-500/20 rounded-xl p-4">
                      <span className="text-red-400 font-bold text-sm mt-0.5 shrink-0">FIXED</span>
                      <span className="text-gray-400 text-sm">{p.fixed}</span>
                    </div>
                    <div className="flex items-start gap-3 bg-green-500/5 border border-green-500/20 rounded-xl p-4">
                      <span className="text-green-400 font-bold text-sm mt-0.5 shrink-0">SMART</span>
                      <span className="text-gray-300 text-sm">{p.smart}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
