/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ceiling of 11.2',
  inputs: {
    x: 11.2,
  },
  outputs: {
    x: 11.2,
    ceiling: 12,
    isInteger: false,
    formattedX: '11.2',
    formattedCeiling: '12',
    primaryResult: '⌈11.2⌉ = 12',
  },
  prose: 'The ceiling of 11.2 is 12, the smallest integer greater than or equal to 11.2.',
} as const;
