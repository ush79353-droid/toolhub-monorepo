/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'qPCR efficiency from slope −3.32',
  inputs: {
    slope: '-3.32',
  },
  outputs: {
    amplificationFactor: 2.000805,
    efficiencyPercent: 100.081,
  },
  prose:
    'A standard-curve slope of −3.32 gives an amplification factor of 2.000805 and efficiency of 100.081%.',
} as const;
