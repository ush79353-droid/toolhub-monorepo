/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Equator quarter-circle haversine',
  inputs: {
    lat1: 0,
    lon1: 0,
    lat2: 0,
    lon2: 90,
  },
  outputs: {
    distanceKm: 10007.557221017962,
  },
  prose:
    'From (0°, 0°) to (0°, 90°) the great-circle distance is 10007.557221017962 km (a quarter of Earth’s circumference).',
} as const;
