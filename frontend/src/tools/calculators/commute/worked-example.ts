/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One-way distance to round trip',
  inputs: {
    oneWayKm: 20,
  },
  outputs: {
    roundTripKm: 40,
  },
  prose:
    'A 20 km one-way commute is a 40 km round trip.',
} as const;
