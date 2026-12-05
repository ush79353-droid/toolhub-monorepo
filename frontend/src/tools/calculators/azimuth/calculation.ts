import {
  DISCLAIMER,
  EARTH_RADIUS_KM,
  MODEL_NOTE,
  type AzimuthResult,
  type AzimuthStatus,
} from './types';

const IDENTICAL_EPS_DEG = 1e-12;
/** Central angle within this of π rad ⇒ treat as antipodal. */
const ANTIPODAL_EPS_RAD = 1e-10;

export function degreesToRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function radiansToDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

/** Normalize bearing into [0, 360). */
export function normalizeAzimuth(deg: number): number {
  if (!Number.isFinite(deg)) throw new Error('Invalid azimuth.');
  const n = ((deg % 360) + 360) % 360;
  // Map exact 360 → 0 for the half-open range [0, 360).
  return n === 0 || Object.is(n, -0) ? 0 : n;
}

export function calculateHaversineA(
  φ1: number,
  φ2: number,
  Δφ: number,
  Δλ: number
): number {
  const a =
    Math.sin(Δφ / 2) ** 2 +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  // Clamp floating-point drift into [0, 1].
  if (a <= 0) return 0;
  if (a >= 1) return 1;
  return a;
}

export function calculateGreatCircleDistanceKm(
  startLatDeg: number,
  startLonDeg: number,
  endLatDeg: number,
  endLonDeg: number
): number {
  const φ1 = degreesToRadians(startLatDeg);
  const φ2 = degreesToRadians(endLatDeg);
  const Δφ = degreesToRadians(endLatDeg - startLatDeg);
  const Δλ = degreesToRadians(endLonDeg - startLonDeg);
  const a = calculateHaversineA(φ1, φ2, Δφ, Δλ);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

/**
 * Initial great-circle bearing from start toward end (degrees, [0, 360)).
 * Returns null when undefined (identical or antipodal).
 */
export function calculateInitialAzimuthDeg(
  startLatDeg: number,
  startLonDeg: number,
  endLatDeg: number,
  endLonDeg: number
): number | null {
  if (areIdentical(startLatDeg, startLonDeg, endLatDeg, endLonDeg)) {
    return null;
  }
  if (areAntipodal(startLatDeg, startLonDeg, endLatDeg, endLonDeg)) {
    return null;
  }

  const φ1 = degreesToRadians(startLatDeg);
  const φ2 = degreesToRadians(endLatDeg);
  const Δλ = degreesToRadians(endLonDeg - startLonDeg);

  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) -
    Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);

  if (!Number.isFinite(y) || !Number.isFinite(x)) return null;
  if (Math.abs(y) < 1e-15 && Math.abs(x) < 1e-15) return null;

  return normalizeAzimuth(radiansToDegrees(Math.atan2(y, x)));
}

export function areIdentical(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): boolean {
  return (
    Math.abs(lat1 - lat2) <= IDENTICAL_EPS_DEG &&
    Math.abs(lon1 - lon2) <= IDENTICAL_EPS_DEG
  );
}

export function areAntipodal(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): boolean {
  if (Math.abs(lat1 + lat2) > IDENTICAL_EPS_DEG * 10) {
    // Fast path: antipodes require opposite latitudes
    const φ1 = degreesToRadians(lat1);
    const φ2 = degreesToRadians(lat2);
    const Δφ = degreesToRadians(lat2 - lat1);
    const Δλ = degreesToRadians(lon2 - lon1);
    const a = calculateHaversineA(φ1, φ2, Δφ, Δλ);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.abs(c - Math.PI) <= ANTIPODAL_EPS_RAD;
  }
  // Opposite latitude: check longitude ±180°
  let dLon = Math.abs(lon2 - lon1);
  while (dLon > 180) dLon = Math.abs(dLon - 360);
  return Math.abs(dLon - 180) <= 1e-9;
}

export function formatDistanceKm(km: number): string {
  if (!Number.isFinite(km)) return '';
  if (km === 0) return '0 km';
  if (km < 1) return `${km.toFixed(4)} km`;
  if (km < 100) return `${Number(km.toFixed(3))} km`;
  return `${Number(km.toFixed(2))} km`;
}

export function formatAzimuthDeg(deg: number | null): string {
  if (deg == null) return 'Undefined';
  const n = normalizeAzimuth(deg);
  const rounded = Number(n.toFixed(4));
  const nearest = Math.round(rounded);
  if (Math.abs(rounded - nearest) < 1e-8) return `${nearest}°`;
  return `${rounded}°`;
}

export function generateAzimuthResult(
  startLat: number,
  startLon: number,
  endLat: number,
  endLon: number
): AzimuthResult {
  const identical = areIdentical(startLat, startLon, endLat, endLon);
  const antipodal =
    !identical && areAntipodal(startLat, startLon, endLat, endLon);

  let status: AzimuthStatus = 'ok';
  let statusMessage: string | null = null;
  let distanceKm = calculateGreatCircleDistanceKm(
    startLat,
    startLon,
    endLat,
    endLon
  );
  let azimuthDeg: number | null = null;

  if (identical) {
    status = 'identical';
    distanceKm = 0;
    azimuthDeg = null;
    statusMessage =
      'Azimuth is undefined because both points are identical.';
  } else if (antipodal) {
    status = 'antipodal';
    azimuthDeg = null;
    statusMessage =
      'Azimuth is undefined for antipodal points—infinitely many shortest great-circle directions.';
  } else {
    azimuthDeg = calculateInitialAzimuthDeg(
      startLat,
      startLon,
      endLat,
      endLon
    );
  }

  return {
    startLatitude: startLat,
    startLongitude: startLon,
    endLatitude: endLat,
    endLongitude: endLon,
    distanceKm,
    azimuthDeg,
    status,
    statusMessage,
    distanceFormatted: formatDistanceKm(distanceKm),
    azimuthFormatted: formatAzimuthDeg(azimuthDeg),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AzimuthResult,
  pageUrl: string
): string {
  const lines = [
    'Azimuth Calculator',
    `Start: ${result.startLatitude}°, ${result.startLongitude}°`,
    `End: ${result.endLatitude}°, ${result.endLongitude}°`,
    `Distance: ${result.distanceFormatted}`,
    `Azimuth: ${result.azimuthFormatted}`,
  ];
  if (result.statusMessage) lines.push(result.statusMessage);
  lines.push(MODEL_NOTE, DISCLAIMER, pageUrl);
  return lines.join('\n');
}
