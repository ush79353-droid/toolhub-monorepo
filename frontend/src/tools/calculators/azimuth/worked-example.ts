/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Eastward equator great-circle azimuth',
  inputs: {
    startLatitude: 0,
    startLongitude: 0,
    endLatitude: 0,
    endLongitude: 90,
  },
  outputs: {
    distanceKm: 10007.557221017962,
    azimuthDeg: 90,
    status: 'ok',
    distanceFormatted: '10007.56 km',
    azimuthFormatted: '90°',
  },
  prose:
    'From 0°, 0° to 0°, 90° the great-circle distance is 10007.56 km with an initial azimuth of 90°.',
} as const;
