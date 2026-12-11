/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '54 ft² at 6 in depth',
  inputs: {
    areaFt2: 54,
    depthIn: 6,
  },
  outputs: {
    areaFt2: 54,
    depthIn: 6,
    volumeYd3: 1,
    solvedField: 'volumeYd3' as const,
    interpretation: '54 ft² × 6 in = 1 cu yd.',
  },
  prose: 'An area of 54 ft² at 6 in depth equals 1 cubic yard.',
} as const;
