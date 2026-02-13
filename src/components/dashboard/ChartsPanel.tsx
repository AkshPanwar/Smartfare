'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { generateHistoricalData, generateRevenueProjection } from '@/lib/pricing-engine';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(15, 15, 35, 0.9)',
      borderColor: 'rgba(124, 58, 237, 0.3)',
      borderWidth: 1,
      padding: 12,
      titleFont: { size: 12 },
      bodyFont: { size: 11 },
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { color: 'rgba(255,255,255,0.03)' },
      ticks: { color: 'rgba(255,255,255,0.3)', font: { size: 10 } },
    },
    y: {
      grid: { color: 'rgba(255,255,255,0.03)' },
      ticks: { color: 'rgba(255,255,255,0.3)', font: { size: 10 } },
    },
  },
  animation: { duration: 1000, easing: 'easeOutQuart' as const },
};

export default function ChartsPanel() {
  const [tab, setTab] = useState<'demand' | 'revenue' | 'surge'>('demand');
  const [historical, setHistorical] = useState<ReturnType<typeof generateHistoricalData> | null>(null);
  const [revenue, setRevenue] = useState<ReturnType<typeof generateRevenueProjection> | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    setHistorical(generateHistoricalData(24));
    setRevenue(generateRevenueProjection());
  }, []);

  if (!historical || !revenue) return null;

  const demandData = {
    labels: historical.timestamps.filter((_, i) => i % 2 === 0),
    datasets: [{
      label: 'Demand',
      data: historical.demands.filter((_, i) => i % 2 === 0),
      borderColor: '#7c3aed',
      backgroundColor: 'rgba(124, 58, 237, 0.1)',
      fill: true,
      tension: 0.4,
      pointRadius: 2,
      pointHoverRadius: 6,
    }],
  };

  const revenueData = {
    labels: revenue.weeks,
    datasets: [
      {
        label: 'Fixed',
        data: revenue.fixed,
        backgroundColor: 'rgba(100, 100, 120, 0.6)',
        borderRadius: 6,
      },
      {
        label: 'SmartFare',
        data: revenue.dynamic,
        backgroundColor: 'rgba(34, 197, 94, 0.6)',
        borderRadius: 6,
      },
    ],
  };

  const surgeData = {
    labels: historical.timestamps.filter((_, i) => i % 2 === 0),
    datasets: [{
      label: 'Multiplier',
      data: historical.multipliers.filter((_, i) => i % 2 === 0),
      borderColor: '#22c55e',
      backgroundColor: 'rgba(34, 197, 94, 0.1)',
      fill: true,
      tension: 0.4,
      pointRadius: 2,
      pointHoverRadius: 6,
    }],
  };

  const tabs = [
    { id: 'demand' as const, label: 'Demand Trends' },
    { id: 'revenue' as const, label: 'Revenue' },
    { id: 'surge' as const, label: 'Surge History' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-white">Analytics</h2>
        <div className="flex gap-1 glass rounded-lg p-1">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                tab === t.id ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64">
        {tab === 'demand' && <Line data={demandData} options={chartOptions} />}
        {tab === 'revenue' && (
          <Bar
            data={revenueData}
            options={{
              ...chartOptions,
              plugins: {
                ...chartOptions.plugins,
                legend: { display: true, labels: { color: 'rgba(255,255,255,0.5)', font: { size: 10 } } },
              },
            }}
          />
        )}
        {tab === 'surge' && <Line data={surgeData} options={chartOptions} />}
      </div>
    </motion.div>
  );
}
