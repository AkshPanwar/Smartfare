import { NextResponse } from 'next/server';
import { getZoneDemandData, getTimeSeed } from '@/lib/mockData';

export async function GET() {
  const timeSeed = getTimeSeed();
  const zones = getZoneDemandData(timeSeed);

  return NextResponse.json({
    zones,
    timeSeed,
    nextRefresh: 30 - (Math.floor(Date.now() / 1000) % 30),
  });
}
