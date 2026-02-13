export type RideStatus = 'searching' | 'assigned' | 'arriving' | 'started' | 'completed';

export interface Booking {
  id: string;
  driverName: string;
  carModel: string;
  vehicleNumber: string;
  driverRating: number;
  eta: number; // minutes
  surgeMultiplier: number;
  finalPrice: number;
  status: RideStatus;
  timestamp: string;
  serviceId: string;
  distance: number;
}

export interface HeatmapZone {
  id: string;
  name: string;
  lat: number;
  lng: number;
  demandLevel: 'low' | 'medium' | 'high';
  surgeMultiplier: number;
  activeRequests: number;
  availableProviders: number;
}

export interface AdminStats {
  totalRidesToday: number;
  revenueToday: number;
  avgSurgeMultiplier: number;
  peakDemandZone: string;
  rideStatusBreakdown: {
    completed: number;
    inProgress: number;
    cancelled: number;
  };
  lastUpdated: string;
}
