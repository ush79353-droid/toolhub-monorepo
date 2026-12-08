/**
 * Nominatim (OpenStreetMap) geocoding — server-only.
 * Usage policy: identify app via User-Agent; keep request rate modest.
 * https://operations.osmfoundation.org/policies/nominatim/
 */

export const NOMINATIM_SEARCH_URL =
  'https://nominatim.openstreetmap.org/search';

export const USER_AGENT =
  'OmegaCalculatorsMileage/1.0 (https://omegacalculators.com; mileage-calculator)';

export interface GeocodedPlace {
  id: string;
  label: string;
  lat: number;
  lon: number;
  type: string;
}

interface NominatimHit {
  place_id?: number;
  display_name?: string;
  lat?: string;
  lon?: string;
  type?: string;
  class?: string;
}

export async function searchLocations(
  query: string,
  limit = 5,
): Promise<GeocodedPlace[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const url = new URL(NOMINATIM_SEARCH_URL);
  url.searchParams.set('q', q);
  url.searchParams.set('format', 'json');
  url.searchParams.set('addressdetails', '0');
  url.searchParams.set('limit', String(Math.min(Math.max(limit, 1), 8)));

  const res = await fetch(url.toString(), {
    headers: {
      Accept: 'application/json',
      'User-Agent': USER_AGENT,
    },
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    throw new Error(`Geocoding failed (${res.status}). Try again shortly.`);
  }

  const data = (await res.json()) as NominatimHit[];
  if (!Array.isArray(data)) return [];

  return data
    .map((hit) => {
      const lat = Number(hit.lat);
      const lon = Number(hit.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      const label = (hit.display_name ?? '').trim();
      if (!label) return null;
      return {
        id: String(hit.place_id ?? `${lat},${lon}`),
        label,
        lat,
        lon,
        type: hit.type || hit.class || 'place',
      } satisfies GeocodedPlace;
    })
    .filter((p): p is GeocodedPlace => p != null);
}

export async function geocodeLocation(
  query: string,
): Promise<GeocodedPlace | null> {
  const hits = await searchLocations(query, 1);
  return hits[0] ?? null;
}
