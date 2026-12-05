import {
  DISCLAIMER,
  DISTANCE_UNITS,
  EARTH_RADIUS_KM,
  MODEL_NOTE,
  type DistanceUnit,
  type LatHemisphere,
  type LonHemisphere,
  type LatLonDistanceResult,
  type PointDms,
} from './types';

export function degreesToRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function convertDMSToDecimalDegrees(
  degrees: number,
  minutes: number,
  seconds: number,
  sign: 1 | -1
): number {
  const magnitude = Math.abs(degrees) + minutes / 60 + seconds / 3600;
  return sign * magnitude;
}

export function latSign(hem: LatHemisphere): 1 | -1 {
  return hem === 'N' ? 1 : -1;
}

export function lonSign(hem: LonHemisphere): 1 | -1 {
  return hem === 'E' ? 1 : -1;
}

export function decimalDegreesToDMS(decimalDegrees: number): {
  degrees: number;
  minutes: number;
  seconds: number;
} {
  const absolute = Math.abs(decimalDegrees);
  let degrees = Math.floor(absolute + 1e-12);
  const totalMinutes = (absolute - degrees) * 60;
  let minutes = Math.floor(totalMinutes + 1e-12);
  let seconds = (totalMinutes - minutes) * 60;
  if (seconds >= 60 - 1e-10) {
    seconds = 0;
    minutes += 1;
  }
  if (minutes >= 60) {
    minutes = 0;
    degrees += 1;
  }
  return { degrees, minutes, seconds };
}

export function pointDmsFromDecimal(
  lat: number,
  lon: number
): PointDms {
  const latParts = decimalDegreesToDMS(lat);
  const lonParts = decimalDegreesToDMS(lon);
  return {
    latDeg: String(latParts.degrees),
    latMin: String(latParts.minutes),
    latSec: String(Number(latParts.seconds.toFixed(4))),
    latHem: lat < 0 ? 'S' : 'N',
    lonDeg: String(lonParts.degrees),
    lonMin: String(lonParts.minutes),
    lonSec: String(Number(lonParts.seconds.toFixed(4))),
    lonHem: lon < 0 ? 'W' : 'E',
  };
}

function haversineA(φ1: number, φ2: number, Δφ: number, Δλ: number): number {
  const a =
    Math.sin(Δφ / 2) ** 2 +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  if (a <= 0) return 0;
  if (a >= 1) return 1;
  return a;
}

export function calculateCentralAngleRad(
  lat1Deg: number,
  lon1Deg: number,
  lat2Deg: number,
  lon2Deg: number
): number {
  const φ1 = degreesToRadians(lat1Deg);
  const φ2 = degreesToRadians(lat2Deg);
  const Δφ = degreesToRadians(lat2Deg - lat1Deg);
  const Δλ = degreesToRadians(lon2Deg - lon1Deg);
  const a = haversineA(φ1, φ2, Δφ, Δλ);
  return 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function calculateHaversineDistanceKm(
  lat1Deg: number,
  lon1Deg: number,
  lat2Deg: number,
  lon2Deg: number
): number {
  return EARTH_RADIUS_KM * calculateCentralAngleRad(lat1Deg, lon1Deg, lat2Deg, lon2Deg);
}

export function convertDistanceFromKm(
  km: number,
  unit: DistanceUnit
): number {
  const row = DISTANCE_UNITS.find((u) => u.value === unit);
  return km * (row?.fromKm ?? 1);
}

export function formatDistance(km: number, unit: DistanceUnit): string {
  const v = convertDistanceFromKm(km, unit);
  if (!Number.isFinite(v)) return '';
  if (v === 0) return `0 ${unit}`;
  if (v < 1) return `${v.toFixed(4)} ${unit}`;
  if (v < 100) return `${Number(v.toFixed(3))} ${unit}`;
  return `${Number(v.toFixed(2))} ${unit}`;
}

export function formatCoordPair(lat: number, lon: number): string {
  const latH = lat < 0 ? 'S' : 'N';
  const lonH = lon < 0 ? 'W' : 'E';
  const latAbs = Math.abs(lat);
  const lonAbs = Math.abs(lon);
  const latStr =
    Math.abs(latAbs - Math.round(latAbs)) < 1e-10
      ? String(Math.round(latAbs))
      : String(Number(latAbs.toFixed(6)));
  const lonStr =
    Math.abs(lonAbs - Math.round(lonAbs)) < 1e-10
      ? String(Math.round(lonAbs))
      : String(Number(lonAbs.toFixed(6)));
  return `${latStr}° ${latH}, ${lonStr}° ${lonH}`;
}

export function generateDistanceResult(
  aLat: number,
  aLon: number,
  bLat: number,
  bLon: number,
  distanceUnit: DistanceUnit
): LatLonDistanceResult {
  const distanceKm = calculateHaversineDistanceKm(aLat, aLon, bLat, bLon);
  const distanceInUnit = convertDistanceFromKm(distanceKm, distanceUnit);
  return {
    aLat,
    aLon,
    bLat,
    bLon,
    distanceKm,
    distanceInUnit,
    distanceUnit,
    distanceFormatted: formatDistance(distanceKm, distanceUnit),
    aFormatted: formatCoordPair(aLat, aLon),
    bFormatted: formatCoordPair(bLat, bLon),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: LatLonDistanceResult,
  pageUrl: string
): string {
  return [
    'Latitude Longitude Distance Calculator',
    `Point A: ${result.aFormatted}`,
    `Point B: ${result.bFormatted}`,
    `Distance: ${result.distanceFormatted}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
