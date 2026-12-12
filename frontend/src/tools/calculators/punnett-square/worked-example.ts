/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'AA × AA monohybrid cross',
  inputs: {
    mother: 'AA' as const,
    father: 'AA' as const,
  },
  outputs: {
    chanceAA: 100,
    chanceAa: 0,
    chanceaa: 0,
  },
  prose:
    'When both parents are AA, all offspring are AA (100% AA, 0% Aa, 0% aa).',
} as const;
