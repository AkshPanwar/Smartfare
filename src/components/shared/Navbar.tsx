'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass-strong"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-sm font-bold">
            SF
          </div>
          <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            SmartFare
          </span>
        </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Problem', 'Revenue', 'Architecture', 'Market'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
            <Link href="/heatmap" className="text-sm text-gray-400 hover:text-white transition-colors">
              Heatmap
            </Link>
            <Link href="/admin" className="text-sm text-gray-400 hover:text-white transition-colors">
              Admin
            </Link>
            <Link href="/dashboard">
              <button className="px-5 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all hover:scale-105">
                Dashboard
              </button>
            </Link>
          </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        className="md:hidden overflow-hidden"
      >
          <div className="px-4 pb-4 space-y-3">
            {['Problem', 'Revenue', 'Architecture', 'Market'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block text-sm text-gray-400 hover:text-white transition-colors py-2"
              >
                {item}
              </a>
            ))}
            <Link href="/heatmap" onClick={() => setOpen(false)} className="block text-sm text-gray-400 hover:text-white transition-colors py-2">
              Heatmap
            </Link>
            <Link href="/admin" onClick={() => setOpen(false)} className="block text-sm text-gray-400 hover:text-white transition-colors py-2">
              Admin
            </Link>
            <Link href="/dashboard" onClick={() => setOpen(false)}>
              <button className="w-full px-5 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white text-sm font-semibold">
                Dashboard
              </button>
            </Link>
          </div>
      </motion.div>
    </motion.nav>
  );
}
