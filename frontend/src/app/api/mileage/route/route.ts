import { NextResponse } from 'next/server';
import { geocodeLocation } from '@/server/mileage/nominatim';
import { calculateDrivingRoute } from '@/server/mileage/osrm';
import {
  formatRoutePayload,
  type MileagePlaceInput,
} from '@/tools/calculators/mileage/calculation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface Body {
  from?: MileagePlaceInput | null;
  to?: MileagePlaceInput | null;
}

async function resolvePlace(
  input: MileagePlaceInput | null | undefined,
  field: 'from' | 'to',
): Promise<{ label: string; lat: number; lon: number } | { error: string }> {
  if (!input) {
    return {
      error:
        field === 'from'
          ? 'Enter a starting location.'
          : 'Enter a destination.',
    };
  }

  if (
    Number.isFinite(input.lat) &&
    Number.isFinite(input.lon) &&
    input.label.trim()
  ) {
    return {
      label: input.label.trim(),
      lat: input.lat as number,
      lon: input.lon as number,
    };
  }

  const query = (input.query ?? input.label ?? '').trim();
  if (!query) {
    return {
      error:
        field === 'from'
          ? 'Enter a starting location.'
          : 'Enter a destination.',
    };
  }

  try {
    const hit = await geocodeLocation(query);
    if (!hit) {
      return {
        error:
          field === 'from'
            ? 'Could not find the starting location.'
            : 'Could not find the destination.',
      };
    }
    return { label: hit.label, lat: hit.lat, lon: hit.lon };
  } catch (err) {
    return {
      error:
        err instanceof Error
          ? err.message
          : 'Geocoding failed. Try again shortly.',
    };
  }
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON body.' },
      { status: 400 },
    );
  }

  const from = await resolvePlace(body.from, 'from');
  if ('error' in from) {
    return NextResponse.json(
      { ok: false, error: from.error, field: 'from' },
      { status: 400 },
    );
  }

  const to = await resolvePlace(body.to, 'to');
  if ('error' in to) {
    return NextResponse.json(
      { ok: false, error: to.error, field: 'to' },
      { status: 400 },
    );
  }

  if (
    Math.abs(from.lat - to.lat) < 1e-6 &&
    Math.abs(from.lon - to.lon) < 1e-6
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Starting location and destination must be different.',
      },
      { status: 400 },
    );
  }

  try {
    const routed = await calculateDrivingRoute(from, to, true);
    const result = formatRoutePayload({
      from,
      to,
      routes: routed.routes,
      attribution: routed.attribution,
      provider: routed.provider,
    });
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Unable to calculate a driving route.';
    return NextResponse.json({ ok: false, error: message }, { status: 502 });
  }
}
