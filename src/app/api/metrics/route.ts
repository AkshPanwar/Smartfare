import { NextResponse } from 'next/server';
import { generateHistoricalData, generateRevenueProjection } from '@/lib/pricing-engine';

export async function GET() {
  return NextResponse.json({
    historical: generateHistoricalData(24),
    revenue: generateRevenueProjection(),
  });
}
