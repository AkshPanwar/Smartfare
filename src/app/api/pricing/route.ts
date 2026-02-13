import { NextRequest, NextResponse } from 'next/server';
import { calculatePrice, SERVICES } from '@/lib/pricing-engine';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { serviceId, distance, isUrgent, activeRequests, availableProviders } = body;

    const breakdown = calculatePrice({
      serviceId: serviceId || 'cleaning',
      distance: Math.min(20, Math.max(0, distance || 0)),
      isUrgent: !!isUrgent,
      activeRequests,
      availableProviders,
    });

    return NextResponse.json(breakdown);
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({ services: SERVICES });
}
