/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 dozen to individual units',
  inputs: {
    value: 1,
    unit: 'dozen' as const,
  },
  outputs: {
    units: 12,
    unit: 12,
    pair: 6,
    dozen: 1,
    score: 0.6,
  },
  prose:
    '1 dozen equals 12 individual units (6 pairs, 0.6 score).',
} as const;
