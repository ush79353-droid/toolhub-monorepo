/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Antipode of 40° N, 30° E',
  inputs: {
    latitude: 40,
    longitude: 30,
  },
  outputs: {
    latitude: 40,
    longitude: 30,
    antipodeLatitude: -40,
    antipodeLongitude: -150,
    latitudeFormatted: '40°',
    longitudeFormatted: '30°',
    antipodeLatitudeFormatted: '-40°',
    antipodeLongitudeFormatted: '-150°',
    originalDirectional: '40° N, 30° E',
    antipodeDirectional: '40° S, 150° W',
  },
  prose:
    'A point at 40° N, 30° E has its antipode at 40° S, 150° W (−40°, −150°).',
} as const;
