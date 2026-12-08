/**
 * OSRM public driving router — server-only.
 * Demo endpoint; production may set OSRM_BASE_URL to a dedicated instance.
 * https://project-osrm.org/
 */

export interface RouteLineString {
  type: 'LineString';
  coordinates: [number, number][];
}

export interface RouteLegSummary {
  distanceMeters: number;
  durationSeconds: number;
  geometry: RouteLineString | null;
  summary: string;
}

export interface DrivingRouteResult {
  routes: RouteLegSummary[];
  provider: 'osrm';
  attribution: string;
}

type OsrmResponse = {
  code?: string;
  message?: string;
  routes?: Array<{
    distance?: number;
    duration?: number;
    geometry?: RouteLineString;
    legs?: Array<{ summary?: string }>;
  }>;
};

function osrmBase(): string {
  return (
    process.env.OSRM_BASE_URL?.trim().replace(/\/$/, '') ||
    'https://router.project-osrm.org'
  );
}

export async function calculateDrivingRoute(
  from: { lat: number; lon: number },
  to: { lat: number; lon: number },
  alternatives = true,
): Promise<DrivingRouteResult> {
  const coords = `${from.lon},${from.lat};${to.lon},${to.lat}`;
  const url = new URL(`${osrmBase()}/route/v1/driving/${coords}`);
  url.searchParams.set('overview', 'full');
  url.searchParams.set('geometries', 'geojson');
  url.searchParams.set('alternatives', alternatives ? 'true' : 'false');
  url.searchParams.set('steps', 'false');

  const res = await fetch(url.toString(), {
    headers: { Accept: 'application/json' },
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    throw new Error(`Routing failed (${res.status}). Try again shortly.`);
  }

  const data = (await res.json()) as OsrmResponse;
  if (data.code && data.code !== 'Ok') {
    throw new Error(
      data.message?.trim() ||
        'No driving route found between these locations.',
    );
  }

  const routes = (data.routes ?? [])
    .map((r, index) => {
      const distanceMeters = Number(r.distance);
      const durationSeconds = Number(r.duration);
      if (
        !Number.isFinite(distanceMeters) ||
        !Number.isFinite(durationSeconds) ||
        distanceMeters < 0 ||
        durationSeconds < 0
      ) {
        return null;
      }
      const summary =
        r.legs?.map((l) => l.summary).filter(Boolean).join(' · ') ||
        `Route ${index + 1}`;
      return {
        distanceMeters,
        durationSeconds,
        geometry: r.geometry ?? null,
        summary,
      } satisfies RouteLegSummary;
    })
    .filter((r): r is RouteLegSummary => r != null);

  if (routes.length === 0) {
    throw new Error('No driving route found between these locations.');
  }

  return {
    routes,
    provider: 'osrm',
    attribution:
      'Routing © OSRM / OpenStreetMap contributors. Estimates exclude live traffic.',
  };
}
