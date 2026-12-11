/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 millimeter to kilometers',
  inputs: {
    source: 'mm' as const,
    mm: 1,
    km: null,
  },
  outputs: {
    mm: 1,
    km: 0.000001,
    explanation: '1 mm ÷ 1000000 = 0.000001 km',
  },
  prose:
    '1 millimeter equals 0.000001 kilometers (1 mm ÷ 1000000 = 0.000001 km).',
} as const;
