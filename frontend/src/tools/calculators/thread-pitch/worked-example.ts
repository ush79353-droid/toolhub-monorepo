/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pitch and TPI from length and thread count',
  inputs: {
    lengthIn: 2,
    threads: 48,
  },
  outputs: {
    lengthIn: 2,
    threads: 48,
    tpi: 24,
    pitchIn: 0.041667,
    interpretation: 'P=0.04167 in · TPI=24 · n=48.',
  },
  prose:
    'A 2 in length with 48 threads has pitch 0.041667 in and TPI 24.',
} as const;
