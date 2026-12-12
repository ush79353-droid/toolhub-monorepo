/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangle area 30 m × 20 m',
  inputs: {
    lengthM: 30,
    widthM: 20,
  },
  outputs: {
    areaM2: 600,
  },
  prose:
    'A 30 m by 20 m rectangle has an area of 600 m².',
} as const;
