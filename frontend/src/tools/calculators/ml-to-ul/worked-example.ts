/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2.5 mL to microliters',
  inputs: {
    milliliters: 2.5,
    units: {
      milliliters: 'mL' as const,
      microliters: 'uL' as const,
      other: 'L' as const,
    },
  },
  outputs: {
    milliliters: 2.5,
    values: {
      milliliters: 2.5,
      microliters: 2500,
      other: 0.0025,
    },
  },
  prose:
    '2.5 mL equals 2500 µL (0.0025 L).',
} as const;
