/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Room area from length and width',
  inputs: {
    length: 5,
    width: 4,
    lengthUnit: 'm' as const,
    widthUnit: 'm' as const,
  },
  outputs: {
    areaM2: 20,
  },
  prose:
    'A room that is 5 m by 4 m has an area of 20 square meters.',
} as const;
