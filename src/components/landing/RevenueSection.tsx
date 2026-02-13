'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import AnimatedCounter from '../shared/AnimatedCounter';

export default function RevenueSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 px-4 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-green-400 tracking-wider uppercase">Revenue Impact</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">20% Revenue Increase</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            SmartFare&apos;s dynamic pricing captures demand surplus that fixed pricing leaves on the table.
          </p>
        </motion.div>

        {/* Revenue comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl overflow-hidden mb-12"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Model</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">Avg Price</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">Weekly Bookings</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">Revenue</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full bg-gray-500" />
                      <span className="text-gray-300 font-medium">Fixed Pricing</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right text-gray-400">₹600</td>
                  <td className="px-6 py-5 text-right text-gray-400">100</td>
                  <td className="px-6 py-5 text-right text-gray-400 font-mono">₹60,000</td>
                </tr>
                <tr>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-white font-semibold">SmartFare</span>
                      <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full font-semibold">DYNAMIC</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right text-green-400 font-semibold">₹720</td>
                  <td className="px-6 py-5 text-right text-green-400 font-semibold">100</td>
                  <td className="px-6 py-5 text-right text-green-400 font-mono font-bold">₹72,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Revenue Uplift', value: 20, suffix: '%', color: 'from-green-400 to-emerald-400' },
            { label: 'Provider Earnings Boost', value: 35, suffix: '%', color: 'from-purple-400 to-blue-400' },
            { label: 'Service Availability', value: 94, suffix: '%', color: 'from-blue-400 to-cyan-400' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
              className="glass rounded-2xl p-6 text-center card-hover"
            >
              <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
