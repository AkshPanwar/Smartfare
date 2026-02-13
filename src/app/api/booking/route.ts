import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { getDriverForBooking, generateVehicleNumber } from '@/lib/mockData';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { serviceId, distance, surgeMultiplier, finalPrice } = body;

  const seed = Date.now();
  const driver = getDriverForBooking(seed);
  const vehicleNumber = generateVehicleNumber(seed);

  // ETA based on demand level
  const eta = surgeMultiplier > 1.8 ? 12 + Math.floor(Math.random() * 5) :
              surgeMultiplier > 1.3 ? 7 + Math.floor(Math.random() * 4) :
              3 + Math.floor(Math.random() * 4);

  const booking = {
    id: uuidv4(),
    driverName: driver.name,
    carModel: driver.car,
    vehicleNumber,
    driverRating: driver.rating,
    eta,
    surgeMultiplier,
    finalPrice,
    status: 'assigned',
    timestamp: new Date().toISOString(),
    serviceId,
    distance,
  };

  return NextResponse.json(booking);
}
