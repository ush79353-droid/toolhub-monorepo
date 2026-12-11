/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Engine hours to miles at constant speed',
  inputs: {
    hours: 1000,
    speedMph: 30,
  },
  outputs: {
    miles: 30000,
    display: '30,000',
  },
  prose:
    '1,000 engine hours at an average 30 mph equates to 30,000 miles of equivalent distance.',
} as const;
