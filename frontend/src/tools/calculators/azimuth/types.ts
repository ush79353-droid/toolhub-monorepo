/** Mean Earth radius (km) — WGS84 mean ≈ 6371.0088 */
export const EARTH_RADIUS_KM = 6371.0088;

export const MODEL_NOTE =
  'Great-circle distance via Haversine (R = 6371.0088 km). Initial azimuth = atan2 bearing from true north, normalized to [0°, 360°).';

export const DISCLAIMER =
  'Educational spherical Earth model. Not for navigation, surveying, or flight planning.';

export const GUIDANCE_NOTE =
  'Enter start and end latitude/longitude in decimal degrees. Distance (km) and initial azimuth (°) update when all four values are valid.';

export interface AzimuthInput {
  startLatitude: string;
  startLongitude: string;
  endLatitude: string;
  endLongitude: string;
}

export type AzimuthStatus = 'ok' | 'identical' | 'antipodal';

export interface AzimuthResult {
  startLatitude: number;
  startLongitude: number;
  endLatitude: number;
  endLongitude: number;
  distanceKm: number;
  /** Null when undefined (identical or antipodal). */
  azimuthDeg: number | null;
  status: AzimuthStatus;
  statusMessage: string | null;
  distanceFormatted: string;
  azimuthFormatted: string;
  modelNote: string;
  disclaimer: string;
}

export type AzimuthFieldErrors = {
  form?: string;
  startLatitude?: string;
  startLongitude?: string;
  endLatitude?: string;
  endLongitude?: string;
};

/** Demo: equator eastward 0°→90° → ~10007.54 km, azimuth 90°. */
export function createEmptyInput(): AzimuthInput {
  return {
    startLatitude: '0',
    startLongitude: '0',
    endLatitude: '0',
    endLongitude: '90',
  };
}

export function createBlankInput(): AzimuthInput {
  return {
    startLatitude: '',
    startLongitude: '',
    endLatitude: '',
    endLongitude: '',
  };
}
