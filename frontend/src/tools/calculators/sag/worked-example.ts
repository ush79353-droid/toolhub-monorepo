/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sag from radius and diameter',
  inputs: {
    radiusM: 10,
    diameterM: 13,
    sagM: null,
  },
  outputs: {
    radiusM: 10,
    diameterM: 13,
    sagM: 2.400658,
    interpretation: 'Sag 2.4007 m for R=10 m and D=13 m.',
  },
  prose:
    'A circular segment with radius 10 m and chord diameter 13 m has a sag of 2.400658 m.',
} as const;
