export interface Service {
  id: string;
  name: string;
  basePrice: number;
  icon: string;
}

export interface PricingInput {
  serviceId: string;
  distance: number;
  isUrgent: boolean;
  activeRequests?: number;
  availableProviders?: number;
}

export interface PricingBreakdown {
  basePrice: number;
  distanceFee: number;
  demandMultiplier: number;
  urgencyPremium: number;
  finalPrice: number;
  surgeActive: boolean;
  confidenceScore: number;
  insight: string;
  demandRatio: number;
}

export interface SimulationState {
  activeRequests: number;
  availableProviders: number;
  demandMultiplier: number;
  isRunning: boolean;
  notifications: Notification[];
}

export interface Notification {
  id: string;
  message: string;
  type: 'surge' | 'info' | 'warning';
  timestamp: number;
}

export interface HistoricalData {
  timestamp: string;
  service: string;
  basePrice: number;
  finalPrice: number;
  demandMultiplier: number;
  distance: number;
  isUrgent: boolean;
}

export interface RevenueData {
  fixed: number;
  dynamic: number;
  improvement: number;
}
