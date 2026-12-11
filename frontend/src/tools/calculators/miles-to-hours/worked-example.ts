/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Thirty miles at thirty mph',
  inputs: {
    distanceMiles: 30,
    speedMph: 30,
  },
  outputs: {
    seconds: 3600,
    hours: 1,
  },
  prose:
    'Traveling 30 miles at 30 mph takes 3600 seconds, or 1 hour.',
} as const;
