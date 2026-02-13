'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const roadmap = [
  { phase: 'Phase 1', title: 'ML Demand Forecasting', desc: 'Predictive models trained on historical patterns', status: 'current' },
  { phase: 'Phase 2', title: 'Weather-Based Pricing', desc: 'Rain, heat and weather event adjustments', status: 'next' },
  { phase: 'Phase 3', title: 'Event-Based Surge', desc: 'Festival, cricket match, and local event integration', status: 'next' },
  { phase: 'Phase 4', title: 'Provider Rating Integration', desc: 'Premium pricing for top-rated providers', status: 'planned' },
  { phase: 'Phase 5', title: 'White-Label SaaS', desc: 'Licensing the engine to other platforms', status: 'planned' },
  { phase: 'Phase 6', title: 'Mobile SDK', desc: 'Embeddable pricing widget for partner apps', status: 'planned' },
  { phase: 'Phase 7', title: 'Geographic Expansion', desc: 'Southeast Asia and Middle East markets', status: 'vision' },
];

const statusColors: Record<string, string> = {
  current: 'bg-green-400',
  next: 'bg-blue-400',
  planned: 'bg-purple-400',
  vision: 'bg-gray-400',
};

export default function FutureSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 px-4 relative" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-purple-400 tracking-wider uppercase">Future Vision</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            The{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Roadmap</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            SmartFare evolves from a pricing engine into a full market intelligence platform.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 via-blue-600 to-gray-600" />

          <div className="space-y-8">
            {roadmap.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="flex items-start gap-6 pl-4"
              >
                <div className="relative z-10 mt-1">
                  <motion.div
                    className={`w-8 h-8 rounded-full ${statusColors[item.status]} flex items-center justify-center`}
                    animate={item.status === 'current' ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-3 h-3 rounded-full bg-white" />
                  </motion.div>
                </div>
                <div className="glass rounded-2xl p-6 flex-1 card-hover">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold text-purple-400">{item.phase}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      item.status === 'current' ? 'bg-green-500/20 text-green-400' :
                      item.status === 'next' ? 'bg-blue-500/20 text-blue-400' :
                      item.status === 'planned' ? 'bg-purple-500/20 text-purple-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {item.status.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-white font-bold mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
