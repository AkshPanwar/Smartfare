import { NextResponse } from 'next/server';

export async function GET() {
  const baseRequests = Math.floor(Math.random() * 20) + 10;
  const baseProviders = Math.floor(Math.random() * 10) + 5;

  return NextResponse.json({
    activeRequests: baseRequests,
    availableProviders: baseProviders,
    demandRatio: Math.round((baseRequests / baseProviders) * 100) / 100,
    timestamp: Date.now(),
  });
}
