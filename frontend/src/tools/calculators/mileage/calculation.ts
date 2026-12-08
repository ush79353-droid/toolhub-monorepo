/**
 * Mileage Calculator — pure conversions and result formatting.
 * Live geocode/route stay in server modules + API routes.
 */

import {
  METERS_PER_KM,
  METERS_PER_MILE,
  type MileageResult,
  type RouteOption,
} from './types';

export interface MileagePlaceInput {
  label: string;
  query?: string;
  lat?: number | null;
  lon?: number | null;
}

export function convertMetersToMiles(meters: number): number {
  return meters / METERS_PER_MILE;
}

export function convertMetersToKilometers(meters: number): number {
  return meters / METERS_PER_KM;
}

export function formatDrivingDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return '—';
  }
  const seconds = Math.round(totalSeconds);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours === 0 && minutes === 0) {
    return seconds === 0 ? '0 minutes' : 'Less than 1 minute';
  }
  if (hours === 0) {
    return minutes === 1 ? '1 minute' : `${minutes} minutes`;
  }
  if (minutes === 0) {
    return hours === 1 ? '1 hour' : `${hours} hours`;
  }
  const h = hours === 1 ? '1 hour' : `${hours} hours`;
  const m = minutes === 1 ? '1 minute' : `${minutes} minutes`;
  return `${h} ${m}`;
}

export function swapLocations<T extends { fromQuery: string; toQuery: string; fromPlace: unknown; toPlace: unknown }>(
  input: T,
): T {
  return {
    ...input,
    fromQuery: input.toQuery,
    toQuery: input.fromQuery,
    fromPlace: input.toPlace,
    toPlace: input.fromPlace,
  };
}

export function formatRouteResult(option: RouteOption): string {
  return `${option.miles.toFixed(1)} miles · ${option.kilometers.toFixed(1)} km · ${option.durationLabel}`;
}

export function formatRoutePayload(args: {
  from: { label: string; lat: number; lon: number };
  to: { label: string; lat: number; lon: number };
  routes: Array<{
    distanceMeters: number;
    durationSeconds: number;
    geometry: { type: 'LineString'; coordinates: [number, number][] } | null;
    summary: string;
  }>;
  attribution: string;
  provider: string;
}): MileageResult {
  const routes: RouteOption[] = args.routes.map((r) => {
    const miles = convertMetersToMiles(r.distanceMeters);
    const kilometers = convertMetersToKilometers(r.distanceMeters);
    const durationLabel = formatDrivingDuration(r.durationSeconds);
    return {
      distanceMeters: r.distanceMeters,
      durationSeconds: r.durationSeconds,
      miles,
      kilometers,
      durationLabel,
      summary: r.summary,
      geometry: r.geometry,
    };
  });

  const primary = routes[0]!;
  return {
    fromLabel: args.from.label,
    toLabel: args.to.label,
    from: { lat: args.from.lat, lon: args.from.lon },
    to: { lat: args.to.lat, lon: args.to.lon },
    routes,
    selectedIndex: 0,
    attribution: args.attribution,
    provider: args.provider,
    summaryText: `From ${args.from.label} to ${args.to.label}: ${formatRouteResult(primary)}`,
  };
}

export function selectRoute(
  result: MileageResult,
  index: number,
): MileageResult {
  if (index < 0 || index >= result.routes.length) return result;
  const option = result.routes[index]!;
  return {
    ...result,
    selectedIndex: index,
    summaryText: `From ${result.fromLabel} to ${result.toLabel}: ${formatRouteResult(option)}`,
  };
}
