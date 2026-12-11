/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Meters per second to km/h',
  inputs: {
    metersPerSecond: 10,
  },
  outputs: {
    kilometersPerHour: 36,
    display: '36',
  },
  prose:
    '10 meters per second equals 36 kilometers per hour.',
} as const;
