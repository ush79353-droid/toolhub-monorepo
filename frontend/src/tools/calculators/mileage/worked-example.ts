/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One-mile route with one-hour drive',
  inputs: {
    from: { label: 'A', lat: 1, lon: 2 },
    to: { label: 'B', lat: 3, lon: 4 },
    distanceMeters: 1609.344,
    durationSeconds: 3600,
  },
  outputs: {
    miles: 1,
    kilometers: 1.609344,
    durationLabel: '1 hour',
    summaryText: 'From A to B: 1.0 miles · 1.6 km · 1 hour',
  },
  prose:
    'A 1609.344-meter route from A to B is 1 mile (1.609344 km) and takes 1 hour to drive.',
} as const;
