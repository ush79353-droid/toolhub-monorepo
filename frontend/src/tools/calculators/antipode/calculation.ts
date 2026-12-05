import { DISCLAIMER, MODEL_NOTE, type AntipodeResult } from './types';

/** Antipode latitude: sign flip. */
export function calculateAntipodeLatitude(latitude: number): number {
  if (!Number.isFinite(latitude)) {
    throw new Error('Invalid latitude.');
  }
  const flipped = -latitude;
  // Avoid IEEE −0 for equator (Object.is(−0, 0) is false under strictEqual).
  return flipped === 0 ? 0 : flipped;
}

/**
 * Antipode longitude: shift by 180° using the signed case rule
 * (matches mandatory QA cases; −180 and +180 are equivalent meridians).
 */
export function calculateAntipodeLongitude(longitude: number): number {
  if (!Number.isFinite(longitude)) {
    throw new Error('Invalid longitude.');
  }
  const shifted = longitude >= 0 ? longitude - 180 : longitude + 180;
  return shifted === 0 ? 0 : shifted;
}

/** Combined form that matches the case rule for lon ∈ [−180, 180]. */
export function normalizeLongitudeShifted(longitude: number): number {
  return calculateAntipodeLongitude(longitude);
}

export function calculateAntipodeCoordinates(
  latitude: number,
  longitude: number
): { antipodeLatitude: number; antipodeLongitude: number } {
  return {
    antipodeLatitude: calculateAntipodeLatitude(latitude),
    antipodeLongitude: calculateAntipodeLongitude(longitude),
  };
}

/** Trim trailing zeros while keeping useful decimal precision. */
export function formatDegrees(value: number, maxDecimals = 6): string {
  if (!Number.isFinite(value)) return '';
  if (Object.is(value, -0) || value === 0) return '0°';
  const rounded = Number(value.toFixed(maxDecimals));
  const nearest = Math.round(rounded);
  if (Math.abs(rounded - nearest) < 1e-10 * Math.max(1, Math.abs(nearest))) {
    return `${nearest}°`;
  }
  return `${String(rounded)}°`;
}

export function formatDirectionalLatitude(lat: number): string {
  if (!Number.isFinite(lat)) return '';
  if (lat === 0 || Object.is(lat, -0)) return '0°';
  const hemi = lat > 0 ? 'N' : 'S';
  return `${formatDegrees(Math.abs(lat)).replace('°', '')}° ${hemi}`;
}

export function formatDirectionalLongitude(lon: number): string {
  if (!Number.isFinite(lon)) return '';
  if (lon === 0 || Object.is(lon, -0)) return '0°';
  // −180 and 180: treat as 180° (date line); prefer W for −180
  if (Math.abs(lon) === 180) return '180°';
  const hemi = lon > 0 ? 'E' : 'W';
  return `${formatDegrees(Math.abs(lon)).replace('°', '')}° ${hemi}`;
}

export function generateAntipodeResult(
  latitude: number,
  longitude: number
): AntipodeResult {
  const { antipodeLatitude, antipodeLongitude } = calculateAntipodeCoordinates(
    latitude,
    longitude
  );

  return {
    latitude,
    longitude,
    antipodeLatitude,
    antipodeLongitude,
    latitudeFormatted: formatDegrees(latitude),
    longitudeFormatted: formatDegrees(longitude),
    antipodeLatitudeFormatted: formatDegrees(antipodeLatitude),
    antipodeLongitudeFormatted: formatDegrees(antipodeLongitude),
    originalDirectional: `${formatDirectionalLatitude(latitude)}, ${formatDirectionalLongitude(longitude)}`,
    antipodeDirectional: `${formatDirectionalLatitude(antipodeLatitude)}, ${formatDirectionalLongitude(antipodeLongitude)}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AntipodeResult,
  pageUrl: string
): string {
  return [
    'Antipode Calculator',
    `Original: ${result.originalDirectional} (${result.latitudeFormatted}, ${result.longitudeFormatted})`,
    `Antipode: ${result.antipodeDirectional} (${result.antipodeLatitudeFormatted}, ${result.antipodeLongitudeFormatted})`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
