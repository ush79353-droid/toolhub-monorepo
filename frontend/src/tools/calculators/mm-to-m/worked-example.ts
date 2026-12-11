/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 millimeter to meters',
  inputs: {
    source: 'mm' as const,
    mm: 1,
    m: null,
  },
  outputs: {
    mm: 1,
    m: 0.001,
    explanation: '1 mm ÷ 1000 = 0.001 m',
  },
  prose:
    '1 millimeter equals 0.001 meters (1 mm ÷ 1000 = 0.001 m).',
} as const;
