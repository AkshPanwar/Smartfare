'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Chart, registerables } from 'chart.js';
import type { AdminStats } from '@/types/booking';

Chart.register(...registerables);

interface Props {
  stats: AdminStats;
  demandTimeData: { hours: string[]; demands: number[]; revenues: number[] };
}

export default function AdminCharts({ stats, demandTimeData }: Props) {
  const lineRef = useRef<HTMLCanvasElement>(null);
  const barRef = useRef<HTMLCanvasElement>(null);
  const pieRef = useRef<HTMLCanvasElement>(null);
  const chartsRef = useRef<Chart[]>([]);

  useEffect(() => {
    // Destroy old charts
    chartsRef.current.forEach(c => c.destroy());
    chartsRef.current = [];

    if (lineRef.current) {
      const chart = new Chart(lineRef.current, {
        type: 'line',
        data: {
          labels: demandTimeData.hours,
          datasets: [{
            label: 'Demand (requests)',
            data: demandTimeData.demands,
            borderColor: '#7c3aed',
            backgroundColor: 'rgba(124, 58, 237, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 4,
            borderWidth: 2,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(0,0,0,0.8)',
              titleColor: '#a78bfa',
              bodyColor: '#e2e8f0',
              borderColor: 'rgba(124,58,237,0.3)',
              borderWidth: 1,
            },
          },
          scales: {
            x: {
              ticks: { color: '#64748b', maxTicksLimit: 8, font: { size: 10 } },
              grid: { color: 'rgba(255,255,255,0.03)' },
            },
            y: {
              ticks: { color: '#64748b', font: { size: 10 } },
              grid: { color: 'rgba(255,255,255,0.05)' },
            },
          },
        },
      });
      chartsRef.current.push(chart);
    }

    if (barRef.current) {
      const chart = new Chart(barRef.current, {
        type: 'bar',
        data: {
          labels: demandTimeData.hours.filter((_, i) => i % 2 === 0),
          datasets: [{
            label: 'Revenue (₹)',
            data: demandTimeData.revenues.filter((_, i) => i % 2 === 0),
            backgroundColor: demandTimeData.revenues.filter((_, i) => i % 2 === 0).map(r =>
              r > 8000 ? 'rgba(124, 58, 237, 0.7)' :
              r > 5000 ? 'rgba(59, 130, 246, 0.7)' :
              'rgba(100, 116, 139, 0.5)'
            ),
            borderRadius: 4,
            borderSkipped: false,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(0,0,0,0.8)',
              callbacks: {
                label: (ctx) => `₹${ctx.raw?.toLocaleString()}`,
              },
            },
          },
          scales: {
            x: {
              ticks: { color: '#64748b', font: { size: 10 } },
              grid: { display: false },
            },
            y: {
              ticks: { color: '#64748b', font: { size: 10 }, callback: (v) => `₹${Number(v) / 1000}k` },
              grid: { color: 'rgba(255,255,255,0.05)' },
            },
          },
        },
      });
      chartsRef.current.push(chart);
    }

    if (pieRef.current) {
      const chart = new Chart(pieRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Completed', 'In Progress', 'Cancelled'],
          datasets: [{
            data: [
              stats.rideStatusBreakdown.completed,
              stats.rideStatusBreakdown.inProgress,
              stats.rideStatusBreakdown.cancelled,
            ],
            backgroundColor: ['#22c55e', '#3b82f6', '#ef4444'],
            borderColor: 'rgba(10, 10, 26, 0.8)',
            borderWidth: 3,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '65%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#94a3b8', font: { size: 11 }, padding: 16, usePointStyle: true },
            },
          },
        },
      });
      chartsRef.current.push(chart);
    }

    return () => {
      chartsRef.current.forEach(c => c.destroy());
      chartsRef.current = [];
    };
  }, [stats, demandTimeData]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Demand vs Time */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl p-6"
      >
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-400" />
          Demand vs Time (24h)
        </h3>
        <div className="h-[250px]">
          <canvas ref={lineRef} />
        </div>
      </motion.div>

      {/* Revenue by Hour */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-2xl p-6"
      >
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400" />
          Revenue by Hour (₹)
        </h3>
        <div className="h-[250px]">
          <canvas ref={barRef} />
        </div>
      </motion.div>

      {/* Ride Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-6 lg:col-span-2 max-w-md mx-auto w-full"
      >
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          Ride Status Breakdown
        </h3>
        <div className="h-[250px]">
          <canvas ref={pieRef} />
        </div>
      </motion.div>
    </div>
  );
}
