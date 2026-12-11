/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NYC latitude and longitude formats',
  inputs: {
    latitude: 40.7128,
    longitude: -74.006,
  },
  outputs: {
    latitudeHemisphere: 'N',
    longitudeHemisphere: 'W',
    latitudeDms: { degrees: 40, minutes: 42, seconds: 46.08 },
    longitudeDms: { degrees: 74, minutes: 0, seconds: 21.6 },
    latitudeDdm: { degrees: 40, decimalMinutes: 42.768 },
    longitudeDdm: { degrees: 74, decimalMinutes: 0.36 },
  },
  prose:
    '40.7128° N, 74.006° W converts to DMS 40° 42′ 46.08″ N, 74° 0′ 21.6″ W (DDM 40° 42.768′ N, 74° 0.36′ W).',
} as const;
