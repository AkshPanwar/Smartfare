import { Service, PricingInput, PricingBreakdown } from '@/types';

export const SERVICES: Service[] = [
  { id: 'cleaning', name: 'House Cleaning', basePrice: 400, icon: '🧹' },
  { id: 'plumbing', name: 'Plumbing', basePrice: 600, icon: '🔧' },
  { id: 'electrical', name: 'Electrical Work', basePrice: 550, icon: '⚡' },
  { id: 'painting', name: 'Painting', basePrice: 500, icon: '🎨' },
  { id: 'carpentry', name: 'Carpentry', basePrice: 700, icon: '🪚' },
  { id: 'appliance', name: 'Appliance Repair', basePrice: 650, icon: '🔌' },
];

const DISTANCE_RATE = 10; // ₹10 per km
const URGENCY_PREMIUM = 150;
const MAX_MULTIPLIER = 2.5;
const FAIR_PRICING_CAP = 2.0;

export interface PricingBreakdownDetailed extends PricingBreakdown {
  trafficAdjustment: number;
  weatherAdjustment: number;
  distanceFare: number;
  timeFare: number;
  fairPricingApplied: boolean;
  originalMultiplier: number;
}

export function calculateDemandMultiplier(activeRequests: number, availableProviders: number): number {
  if (availableProviders === 0) return MAX_MULTIPLIER;
  const ratio = activeRequests / availableProviders;
  if (ratio < 1) return 1.0;
  if (ratio <= 2) return 1.3;
  if (ratio <= 3) return 1.8;
  return MAX_MULTIPLIER;
}

export function generateInsight(demandRatio: number, multiplier: number, isUrgent: boolean): string {
  if (multiplier >= 2.5) {
    return 'Critical demand detected. Maximum surge pricing applied to ensure provider availability and fair compensation.';
  }
  if (multiplier >= 1.8) {
    return 'High request-to-provider ratio detected. Price optimized to incentivize more providers and ensure service availability.';
  }
  if (multiplier >= 1.3) {
    return 'Moderate demand increase observed. Slight price adjustment to maintain optimal supply-demand balance.';
  }
  if (isUrgent) {
    return 'Urgency premium applied. Priority routing enabled to match you with the nearest available provider.';
  }
  return 'Normal demand conditions. Standard pricing in effect with optimal provider availability.';
}

// Deterministic traffic factor based on time of day
function getTrafficFactor(): number {
  const hour = new Date().getHours();
  if ((hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 19)) return 1.15;
  if ((hour >= 11 && hour <= 16)) return 1.05;
  return 1.0;
}

// Deterministic weather factor (simulated stable)
function getWeatherFactor(seed: number): number {
  const timeSeed = Math.floor(Date.now() / 30000);
  const x = Math.sin((timeSeed + seed) * 12.9898) * 43758.5453;
  const r = x - Math.floor(x);
  if (r > 0.8) return 1.15; // Rain
  if (r > 0.6) return 1.05; // Cloudy
  return 1.0; // Clear
}

export function calculatePrice(input: PricingInput, fairPricingEnabled: boolean = false): PricingBreakdownDetailed {
  const service = SERVICES.find(s => s.id === input.serviceId) || SERVICES[0];
  const activeRequests = input.activeRequests ?? 15;
  const availableProviders = input.availableProviders ?? 10;

  const basePrice = service.basePrice;
  const distanceFare = input.distance * DISTANCE_RATE;
  const timeFare = Math.round(basePrice * 0.1); // 10% time-based component
  const trafficFactor = getTrafficFactor();
  const weatherFactor = getWeatherFactor(0);
  const trafficAdjustment = Math.round((basePrice + distanceFare) * (trafficFactor - 1));
  const weatherAdjustment = Math.round((basePrice + distanceFare) * (weatherFactor - 1));

  const originalMultiplier = calculateDemandMultiplier(activeRequests, availableProviders);
  const demandMultiplier = fairPricingEnabled
    ? Math.min(originalMultiplier, FAIR_PRICING_CAP)
    : originalMultiplier;
  const urgencyPremium = input.isUrgent ? URGENCY_PREMIUM : 0;
  const demandRatio = availableProviders > 0 ? activeRequests / availableProviders : MAX_MULTIPLIER;

  const subtotal = basePrice + distanceFare + timeFare + trafficAdjustment + weatherAdjustment;
  const finalPrice = Math.round(subtotal * demandMultiplier + urgencyPremium);

  const confidenceScore = Math.min(97, Math.max(72, Math.round(
    85 + (availableProviders > 5 ? 5 : -3) + (demandRatio < 2 ? 5 : -5)
  )));

  return {
    basePrice,
    distanceFee: distanceFare,
    distanceFare,
    timeFare,
    trafficAdjustment,
    weatherAdjustment,
    demandMultiplier,
    originalMultiplier,
    urgencyPremium,
    finalPrice,
    surgeActive: demandMultiplier > 1.0,
    confidenceScore,
    insight: generateInsight(demandRatio, demandMultiplier, input.isUrgent),
    demandRatio: Math.round(demandRatio * 100) / 100,
    fairPricingApplied: fairPricingEnabled && originalMultiplier > FAIR_PRICING_CAP,
  };
}

export function generateHistoricalData(hours: number = 24): { timestamps: string[]; prices: number[]; multipliers: number[]; demands: number[] } {
  const timestamps: string[] = [];
  const prices: number[] = [];
  const multipliers: number[] = [];
  const demands: number[] = [];

  const now = new Date();
  for (let i = hours; i >= 0; i--) {
    const t = new Date(now.getTime() - i * 3600000);
    timestamps.push(t.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));

    const hour = t.getHours();
    const isPeak = (hour >= 8 && hour <= 11) || (hour >= 17 && hour <= 21);
    // Deterministic smooth curve instead of random
    const peakFactor = isPeak ? Math.sin((hour % 12) * Math.PI / 12) : 0;
    const baseMultiplier = 1.0 + peakFactor * 1.2;
    const clampedMultiplier = Math.min(MAX_MULTIPLIER, Math.round(baseMultiplier * 100) / 100);

    multipliers.push(clampedMultiplier);
    prices.push(Math.round(500 * clampedMultiplier));
    demands.push(Math.round(isPeak ? 18 + peakFactor * 15 : 6 + peakFactor * 5));
  }

  return { timestamps, prices, multipliers, demands };
}

export function generateRevenueProjection(): { weeks: string[]; fixed: number[]; dynamic: number[] } {
  const weeks: string[] = [];
  const fixed: number[] = [];
  const dynamic: number[] = [];

  for (let i = 1; i <= 12; i++) {
    weeks.push(`W${i}`);
    const base = 60000 + i * 800; // Gradual growth, not random
    fixed.push(Math.round(base));
    dynamic.push(Math.round(base * 1.22));
  }

  return { weeks, fixed, dynamic };
}
