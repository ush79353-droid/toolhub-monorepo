/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 knot to kilometers per hour',
  inputs: {
    knots: 1,
  },
  outputs: {
    kph: 1.852,
  },
  prose:
    '1 knot converts to 1.852 kilometers per hour.',
} as const;
