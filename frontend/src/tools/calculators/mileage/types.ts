/**
 * Mileage Calculator — driving distance/time via Nominatim + OSRM (server).
 */

export const METERS_PER_MILE = 1609.344;
export const METERS_PER_KM = 1000;

export const DISCLAIMER =
  'Driving time estimates are approximate and may vary with traffic, road restrictions, and route selection. Routing uses OpenStreetMap / OSRM data — not live traffic.';

export const GUIDANCE_NOTE =
  'Enter From and To locations, then click Get Mileage & Driving Time.';

export const PROVIDER_NOTE =
  'Geocoding: Nominatim (OSM). Routing: OSRM driving profile. Keys stay server-side; public demo endpoints may rate-limit.';

export interface SelectedPlace {
  id: string;
  label: string;
  lat: number;
  lon: number;
}

export interface MileageInput {
  fromQuery: string;
  toQuery: string;
  fromPlace: SelectedPlace | null;
  toPlace: SelectedPlace | null;
}

export interface RouteOption {
  distanceMeters: number;
  durationSeconds: number;
  miles: number;
  kilometers: number;
  durationLabel: string;
  summary: string;
  geometry: { type: 'LineString'; coordinates: [number, number][] } | null;
}

export interface MileageResult {
  fromLabel: string;
  toLabel: string;
  from: { lat: number; lon: number };
  to: { lat: number; lon: number };
  routes: RouteOption[];
  selectedIndex: number;
  attribution: string;
  provider: string;
  summaryText: string;
}

export interface MileageFieldErrors {
  form?: string;
  from?: string;
  to?: string;
}

export function createDefaultInput(): MileageInput {
  return {
    fromQuery: 'New York',
    toQuery: 'Boston',
    fromPlace: null,
    toPlace: null,
  };
}

export function createBlankInput(): MileageInput {
  return {
    fromQuery: '',
    toQuery: '',
    fromPlace: null,
    toPlace: null,
  };
}
