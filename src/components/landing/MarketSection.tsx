'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import AnimatedCounter from '../shared/AnimatedCounter';

const stats = [
  { value: 50000, suffix: '+ Cr', label: 'Indian Home Services Market', prefix: '₹' },
  { value: 73, suffix: '%', label: 'Urban Demand Variability' },
  { value: 25, suffix: '%', label: 'Revenue Improvement Potential' },
  { value: 150, suffix: 'M+', label: 'Gig Workers in India' },
];

const opportunities = [
  {
    icon: '🏙️',
    title: 'Urban Demand Variability',
    desc: 'Peak-hour demand is 3-5x higher than off-peak, creating massive pricing arbitrage opportunity.',
  },
  {
    icon: '📈',
    title: '15-25% Revenue Uplift',
    desc: 'Dynamic pricing consistently delivers double-digit revenue improvements across service verticals.',
  },
  {
    icon: '🌆',
    title: 'Tier-2 City Expansion',
    desc: 'Rapidly growing service economies in 50+ tier-2 cities represent untapped pricing intelligence markets.',
  },
  {
    icon: '♻️',
    title: 'Gig Economy Sustainability',
    desc: 'Fair dynamic compensation reduces provider churn by 40% and improves service quality scores.',
  },
];

export default function MarketSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 px-4 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-cyan-400 tracking-wider uppercase">Market Opportunity</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            A{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Massive
            </span>
            {' '}Addressable Market
          </h2>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center card-hover"
            >
              <div className="text-2xl md:text-3xl font-bold text-white mb-2">
                <AnimatedCounter end={stat.value} prefix={stat.prefix || ''} suffix={stat.suffix} duration={2.5} />
              </div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Opportunity cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {opportunities.map((opp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
              className="glass rounded-2xl p-6 card-hover"
            >
              <div className="text-3xl mb-3">{opp.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{opp.title}</h3>
              <p className="text-sm text-gray-400">{opp.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
