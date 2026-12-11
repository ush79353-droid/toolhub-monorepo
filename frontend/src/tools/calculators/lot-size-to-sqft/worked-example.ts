/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '50 by 100 foot lot in square meters',
  inputs: {
    widthFt: 50,
    lengthFt: 100,
    widthMeters: 15.24,
    lengthMeters: 30.48,
  },
  outputs: {
    areaSquareMeters: 464.5152,
  },
  prose:
    'A lot 50 ft by 100 ft (15.24 m by 30.48 m) covers 464.5152 square meters.',
} as const;
