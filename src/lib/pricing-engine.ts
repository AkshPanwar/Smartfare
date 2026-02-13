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

export function calculatePrice(input: PricingInput): PricingBreakdown {
  const service = SERVICES.find(s => s.id === input.serviceId) || SERVICES[0];
  const activeRequests = input.activeRequests ?? Math.floor(Math.random() * 30) + 5;
  const availableProviders = input.availableProviders ?? Math.floor(Math.random() * 15) + 3;

  const basePrice = service.basePrice;
  const distanceFee = input.distance * DISTANCE_RATE;
  const demandMultiplier = calculateDemandMultiplier(activeRequests, availableProviders);
  const urgencyPremium = input.isUrgent ? URGENCY_PREMIUM : 0;
  const demandRatio = availableProviders > 0 ? activeRequests / availableProviders : MAX_MULTIPLIER;

  const finalPrice = Math.round((basePrice + distanceFee) * demandMultiplier + urgencyPremium);

  const confidenceScore = Math.min(97, Math.max(72, Math.round(
    85 + (availableProviders > 5 ? 5 : -3) + (demandRatio < 2 ? 5 : -5) + (Math.random() * 5)
  )));

  return {
    basePrice,
    distanceFee,
    demandMultiplier,
    urgencyPremium,
    finalPrice,
    surgeActive: demandMultiplier > 1.0,
    confidenceScore,
    insight: generateInsight(demandRatio, demandMultiplier, input.isUrgent),
    demandRatio: Math.round(demandRatio * 100) / 100,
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
    const baseMultiplier = isPeak ? 1.5 + Math.random() * 1.0 : 1.0 + Math.random() * 0.3;
    const clampedMultiplier = Math.min(MAX_MULTIPLIER, Math.round(baseMultiplier * 100) / 100);

    multipliers.push(clampedMultiplier);
    prices.push(Math.round(500 * clampedMultiplier));
    demands.push(Math.round((isPeak ? 20 : 8) + Math.random() * 15));
  }

  return { timestamps, prices, multipliers, demands };
}

export function generateRevenueProjection(): { weeks: string[]; fixed: number[]; dynamic: number[] } {
  const weeks: string[] = [];
  const fixed: number[] = [];
  const dynamic: number[] = [];

  for (let i = 1; i <= 12; i++) {
    weeks.push(`W${i}`);
    const base = 60000 + Math.random() * 5000;
    fixed.push(Math.round(base));
    dynamic.push(Math.round(base * (1.15 + Math.random() * 0.15)));
  }

  return { weeks, fixed, dynamic };
}
