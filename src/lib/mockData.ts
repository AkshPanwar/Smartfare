// Seeded random for stable demo data
function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Get a stable seed based on 30-second windows
export function getTimeSeed(): number {
  return Math.floor(Date.now() / 30000);
}

export const MOCK_DRIVERS = [
  { name: 'Rajesh Kumar', car: 'Maruti Swift', rating: 4.8 },
  { name: 'Amit Singh', car: 'Hyundai i20', rating: 4.6 },
  { name: 'Priya Sharma', car: 'Honda City', rating: 4.9 },
  { name: 'Vikram Patel', car: 'Toyota Innova', rating: 4.5 },
  { name: 'Deepak Verma', car: 'Suzuki Baleno', rating: 4.7 },
  { name: 'Anita Desai', car: 'Hyundai Venue', rating: 4.4 },
  { name: 'Suresh Reddy', car: 'Tata Nexon', rating: 4.6 },
  { name: 'Kavita Nair', car: 'Kia Seltos', rating: 4.8 },
  { name: 'Manoj Tiwari', car: 'Maruti Dzire', rating: 4.3 },
  { name: 'Sunita Joshi', car: 'Honda Amaze', rating: 4.7 },
];

export function generateVehicleNumber(seed: number): string {
  const states = ['PB', 'DL', 'HR', 'UP', 'MH'];
  const r = seededRandom(seed);
  const state = states[Math.floor(r * states.length)];
  const dist = 10 + Math.floor(seededRandom(seed + 1) * 90);
  const letters = 'ABCDEFGHJKLMNPRSTUVWXYZ';
  const l1 = letters[Math.floor(seededRandom(seed + 2) * letters.length)];
  const l2 = letters[Math.floor(seededRandom(seed + 3) * letters.length)];
  const num = 1000 + Math.floor(seededRandom(seed + 4) * 9000);
  return `${state}${dist}${l1}${l2}${num}`;
}

export function getDriverForBooking(seed: number) {
  const idx = Math.floor(seededRandom(seed) * MOCK_DRIVERS.length);
  return MOCK_DRIVERS[idx];
}

// Heatmap zones - static coordinates for Delhi/NCR area
export const HEATMAP_ZONES: Array<{
  id: string;
  name: string;
  lat: number;
  lng: number;
}> = [
  { id: 'z1', name: 'Connaught Place', lat: 28.6315, lng: 77.2167 },
  { id: 'z2', name: 'Karol Bagh', lat: 28.6519, lng: 77.1909 },
  { id: 'z3', name: 'Saket', lat: 28.5244, lng: 77.2066 },
  { id: 'z4', name: 'Dwarka', lat: 28.5921, lng: 77.0460 },
  { id: 'z5', name: 'Rohini', lat: 28.7496, lng: 77.0565 },
  { id: 'z6', name: 'Noida Sector 18', lat: 28.5706, lng: 77.3260 },
  { id: 'z7', name: 'Gurgaon Cyber Hub', lat: 28.4949, lng: 77.0888 },
  { id: 'z8', name: 'Lajpat Nagar', lat: 28.5700, lng: 77.2400 },
  { id: 'z9', name: 'Nehru Place', lat: 28.5494, lng: 77.2530 },
  { id: 'z10', name: 'Pitampura', lat: 28.7000, lng: 77.1319 },
  { id: 'z11', name: 'Janakpuri', lat: 28.6286, lng: 77.0818 },
  { id: 'z12', name: 'Vasant Kunj', lat: 28.5195, lng: 77.1539 },
  { id: 'z13', name: 'Greater Kailash', lat: 28.5432, lng: 77.2350 },
  { id: 'z14', name: 'Rajouri Garden', lat: 28.6467, lng: 77.1225 },
  { id: 'z15', name: 'Indirapuram', lat: 28.6412, lng: 77.3580 },
];

export function getZoneDemandData(timeSeed: number) {
  return HEATMAP_ZONES.map((zone, i) => {
    const seed = timeSeed * 100 + i;
    const r = seededRandom(seed);
    // Create realistic demand patterns - some zones are consistently busier
    const busyZones = ['z1', 'z7', 'z6', 'z3']; // Commercial areas
    const busyBoost = busyZones.includes(zone.id) ? 0.3 : 0;
    const demandScore = Math.min(1, r * 0.7 + busyBoost);

    let demandLevel: 'low' | 'medium' | 'high';
    let surgeMultiplier: number;
    let activeRequests: number;
    let availableProviders: number;

    if (demandScore < 0.35) {
      demandLevel = 'low';
      surgeMultiplier = 1.0 + Math.round(seededRandom(seed + 10) * 20) / 100;
      activeRequests = 3 + Math.floor(seededRandom(seed + 20) * 8);
      availableProviders = 8 + Math.floor(seededRandom(seed + 30) * 10);
    } else if (demandScore < 0.65) {
      demandLevel = 'medium';
      surgeMultiplier = 1.3 + Math.round(seededRandom(seed + 10) * 40) / 100;
      activeRequests = 12 + Math.floor(seededRandom(seed + 20) * 10);
      availableProviders = 5 + Math.floor(seededRandom(seed + 30) * 6);
    } else {
      demandLevel = 'high';
      surgeMultiplier = 1.8 + Math.round(seededRandom(seed + 10) * 50) / 100;
      activeRequests = 20 + Math.floor(seededRandom(seed + 20) * 15);
      availableProviders = 2 + Math.floor(seededRandom(seed + 30) * 4);
    }

    return {
      ...zone,
      demandLevel,
      surgeMultiplier: Math.round(surgeMultiplier * 100) / 100,
      activeRequests,
      availableProviders,
    };
  });
}

// Admin mock data - deterministic based on seed
export function getAdminData(seed: number) {
  const r = (offset: number) => seededRandom(seed + offset);

  const totalRides = 142 + Math.floor(r(1) * 30);
  const revenue = 48500 + Math.floor(r(2) * 12000);
  const avgSurge = 1.3 + Math.round(r(3) * 50) / 100;
  const peakZones = ['Connaught Place', 'Gurgaon Cyber Hub', 'Noida Sector 18', 'Saket'];
  const peakZone = peakZones[Math.floor(r(4) * peakZones.length)];

  const completed = 85 + Math.floor(r(5) * 10);
  const inProgress = 5 + Math.floor(r(6) * 8);
  const cancelled = 100 - completed - inProgress;

  return {
    totalRidesToday: totalRides,
    revenueToday: revenue,
    avgSurgeMultiplier: Math.round(avgSurge * 100) / 100,
    peakDemandZone: peakZone,
    rideStatusBreakdown: {
      completed,
      inProgress: Math.max(0, inProgress),
      cancelled: Math.max(0, cancelled),
    },
    lastUpdated: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
  };
}

// Demand vs Time chart data (smooth, realistic curve)
export function getDemandTimeData() {
  const hours = [];
  const demands = [];
  const revenues = [];

  for (let h = 0; h < 24; h++) {
    hours.push(`${h.toString().padStart(2, '0')}:00`);
    // Realistic demand curve: low at night, peaks at 9am and 6pm
    const nightDip = h >= 0 && h < 6 ? 0.2 + h * 0.05 : 1;
    const morningPeak = h >= 7 && h <= 10 ? 0.8 + Math.sin((h - 7) * Math.PI / 6) * 0.4 : 0;
    const afternoonLull = h >= 11 && h <= 15 ? 0.5 + Math.sin((h - 11) * Math.PI / 8) * 0.15 : 0;
    const eveningPeak = h >= 16 && h <= 21 ? 0.7 + Math.sin((h - 16) * Math.PI / 10) * 0.5 : 0;
    const latePeak = h >= 22 ? 0.4 - (h - 22) * 0.1 : 0;

    const demand = Math.max(5, Math.round((nightDip + morningPeak + afternoonLull + eveningPeak + latePeak) * 30));
    demands.push(demand);

    // Revenue correlates with demand but with some surge premium
    const surgeBoost = demand > 20 ? 1.4 : demand > 15 ? 1.2 : 1.0;
    revenues.push(Math.round(demand * 350 * surgeBoost));
  }

  return { hours, demands, revenues };
}

// Peak hour scenario for demo mode
export const DEMO_SCENARIO = {
  name: 'Peak Hour Simulation',
  activeRequests: 28,
  availableProviders: 6,
  demandMultiplier: 1.8,
  description: 'Evening rush hour with high demand and limited provider availability.',
};
