import { NextResponse } from 'next/server';
import { searchLocations } from '@/server/mileage/nominatim';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') ?? '').trim();
  if (q.length < 2) {
    return NextResponse.json({ ok: true, places: [] });
  }

  try {
    const places = await searchLocations(q, 6);
    return NextResponse.json({ ok: true, places });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Location search failed.';
    return NextResponse.json({ ok: false, error: message }, { status: 502 });
  }
}
