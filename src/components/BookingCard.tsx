'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Booking, RideStatus } from '@/types/booking';

interface Props {
  serviceId: string;
  distance: number;
  surgeMultiplier: number;
  finalPrice: number;
  onBookingComplete?: () => void;
}

const STATUS_STEPS: { status: RideStatus; label: string; icon: string; delay: number }[] = [
  { status: 'searching', label: 'Searching for driver...', icon: '🔍', delay: 0 },
  { status: 'assigned', label: 'Driver assigned!', icon: '✅', delay: 2000 },
  { status: 'arriving', label: 'Driver is arriving...', icon: '🚗', delay: 5000 },
  { status: 'started', label: 'Ride in progress', icon: '📍', delay: 9000 },
  { status: 'completed', label: 'Ride completed!', icon: '🏁', delay: 14000 },
];

export default function BookingCard({ serviceId, distance, surgeMultiplier, finalPrice, onBookingComplete }: Props) {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [currentStatus, setCurrentStatus] = useState<RideStatus | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const startBooking = useCallback(async () => {
    setIsBooking(true);
    setCurrentStatus('searching');
    setShowConfirmation(false);

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceId, distance, surgeMultiplier, finalPrice }),
      });
      const data: Booking = await res.json();
      setBooking(data);

      // Progress through statuses
      const timeouts: NodeJS.Timeout[] = [];
      STATUS_STEPS.forEach((step, i) => {
        if (i === 0) return; // Already on searching
        const t = setTimeout(() => {
          setCurrentStatus(step.status);
          if (step.status === 'completed') {
            setShowConfirmation(true);
            onBookingComplete?.();
          }
        }, step.delay);
        timeouts.push(t);
      });

      return () => timeouts.forEach(clearTimeout);
    } catch {
      setIsBooking(false);
      setCurrentStatus(null);
    }
  }, [serviceId, distance, surgeMultiplier, finalPrice, onBookingComplete]);

  const resetBooking = () => {
    setBooking(null);
    setCurrentStatus(null);
    setIsBooking(false);
    setShowConfirmation(false);
  };

  const currentStepIndex = STATUS_STEPS.findIndex(s => s.status === currentStatus);
  const currentStepInfo = STATUS_STEPS[currentStepIndex];

  if (!isBooking) {
    return (
      <motion.button
        onClick={startBooking}
        className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white font-bold text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all ripple-btn"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Book Ride — ₹{finalPrice}
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 overflow-hidden"
    >
      {/* Status Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          {STATUS_STEPS.map((step, i) => (
            <div key={step.status} className="flex flex-col items-center flex-1">
              <motion.div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  i <= currentStepIndex
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-800 text-gray-500'
                }`}
                animate={i === currentStepIndex ? { scale: [1, 1.15, 1] } : {}}
                transition={{ repeat: i === currentStepIndex && currentStatus !== 'completed' ? Infinity : 0, duration: 1.5 }}
              >
                {i < currentStepIndex ? '✓' : step.icon}
              </motion.div>
              <span className={`text-[10px] mt-1 text-center ${i <= currentStepIndex ? 'text-gray-300' : 'text-gray-600'}`}>
                {step.label.split('...')[0].split('!')[0]}
              </span>
            </div>
          ))}
        </div>
        <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentStepIndex + 1) / STATUS_STEPS.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Current Status */}
      {currentStepInfo && (
        <motion.div
          key={currentStatus}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-center mb-4"
        >
          <span className="text-2xl">{currentStepInfo.icon}</span>
          <p className="text-white font-semibold mt-1">{currentStepInfo.label}</p>
          {currentStatus === 'searching' && (
            <div className="flex justify-center mt-2 gap-1">
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-purple-400"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* Booking Details */}
      <AnimatePresence>
        {booking && currentStatus !== 'searching' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-3 mt-4 pt-4 border-t border-white/5"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-lg font-bold text-white">
                {booking.driverName.charAt(0)}
              </div>
              <div>
                <p className="text-white font-semibold">{booking.driverName}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span className="text-yellow-400">★ {booking.driverRating}</span>
                  <span>•</span>
                  <span>{booking.carModel}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="glass rounded-lg p-3">
                <p className="text-xs text-gray-500">Vehicle</p>
                <p className="text-white font-mono text-xs mt-0.5">{booking.vehicleNumber}</p>
              </div>
              <div className="glass rounded-lg p-3">
                <p className="text-xs text-gray-500">ETA</p>
                <p className="text-white font-mono text-xs mt-0.5">{booking.eta} min</p>
              </div>
              <div className="glass rounded-lg p-3">
                <p className="text-xs text-gray-500">Surge</p>
                <p className={`font-mono text-xs mt-0.5 ${booking.surgeMultiplier > 1.5 ? 'text-orange-400' : 'text-green-400'}`}>
                  ×{booking.surgeMultiplier.toFixed(2)}
                </p>
              </div>
              <div className="glass rounded-lg p-3">
                <p className="text-xs text-gray-500">Total</p>
                <p className="text-white font-bold font-mono text-xs mt-0.5">₹{booking.finalPrice}</p>
              </div>
            </div>

            <div className="text-xs text-gray-500 text-center">
              Booking ID: {booking.id.substring(0, 8)}...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 pt-4 border-t border-white/5 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="w-16 h-16 mx-auto bg-green-500/20 rounded-full flex items-center justify-center mb-3"
            >
              <span className="text-3xl">✅</span>
            </motion.div>
            <p className="text-green-400 font-semibold mb-1">Ride Completed Successfully!</p>
            <p className="text-xs text-gray-500 mb-4">Thank you for using SmartFare</p>
            <button
              onClick={resetBooking}
              className="px-6 py-2 glass rounded-lg text-sm text-gray-300 hover:text-white transition-colors"
            >
              Book Another Ride
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
