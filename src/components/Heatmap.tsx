'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import type { HeatmapZone } from '@/types/booking';

interface Props {
  zones: HeatmapZone[];
  onZoneClick: (zone: HeatmapZone) => void;
}

function getColor(level: string): string {
  if (level === 'high') return '#ef4444';
  if (level === 'medium') return '#eab308';
  return '#22c55e';
}

function getRadius(level: string): number {
  if (level === 'high') return 1200;
  if (level === 'medium') return 900;
  return 700;
}

export default function HeatmapComponent({ zones, onZoneClick }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const circlesRef = useRef<L.Circle[]>([]);
  const [mapReady, setMapReady] = useState(false);

  const initMap = useCallback(async () => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const L = (await import('leaflet')).default;

    const map = L.map(mapRef.current, {
      center: [28.6139, 77.2090],
      zoom: 11,
      zoomControl: true,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;
    setMapReady(true);
  }, []);

  useEffect(() => {
    initMap();
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [initMap]);

  // Update circles when zones change
  useEffect(() => {
    if (!mapInstanceRef.current || !mapReady) return;

    const loadLeaflet = async () => {
      const L = (await import('leaflet')).default;
      const map = mapInstanceRef.current!;

      // Remove old circles
      circlesRef.current.forEach(c => c.remove());
      circlesRef.current = [];

      zones.forEach(zone => {
        const color = getColor(zone.demandLevel);
        const radius = getRadius(zone.demandLevel);

        const circle = L.circle([zone.lat, zone.lng], {
          radius,
          color,
          fillColor: color,
          fillOpacity: 0.25,
          weight: 2,
          opacity: 0.6,
        }).addTo(map);

        circle.on('click', () => onZoneClick(zone));

        // Add a label marker
        const icon = L.divIcon({
          html: `<div style="
            background: rgba(0,0,0,0.75);
            color: ${color};
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 10px;
            font-weight: 600;
            white-space: nowrap;
            border: 1px solid ${color}40;
          ">${zone.name}<br/><span style="color: white">×${zone.surgeMultiplier.toFixed(2)}</span></div>`,
          className: '',
          iconSize: [0, 0],
        });

        L.marker([zone.lat, zone.lng], { icon }).addTo(map).on('click', () => onZoneClick(zone));
        circlesRef.current.push(circle);
      });
    };

    loadLeaflet();
  }, [zones, mapReady, onZoneClick]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative rounded-2xl overflow-hidden border border-white/10"
    >
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      />
      <div ref={mapRef} className="w-full h-[500px] md:h-[600px]" />

      {/* Legend */}
      <div className="absolute bottom-4 left-4 glass rounded-xl p-3 z-[1000]">
        <p className="text-xs text-gray-400 font-semibold mb-2">Demand Level</p>
        <div className="space-y-1.5">
          {[
            { color: '#22c55e', label: 'Low', range: '1.0× - 1.2×' },
            { color: '#eab308', label: 'Medium', range: '1.3× - 1.7×' },
            { color: '#ef4444', label: 'High', range: '1.8× - 2.5×' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-gray-300">{item.label}</span>
              <span className="text-xs text-gray-500">{item.range}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
