/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two US customary cups to milliliters',
  inputs: {
    source: 'cups' as const,
    ml: null,
    cups: 2,
    cupStandard: 'usCustomary' as const,
  },
  outputs: {
    source: 'cups' as const,
    ml: 473.176473,
    cups: 2,
    cupStandard: 'usCustomary' as const,
    mlPerCup: 236.5882365,
  },
  prose:
    '2 US customary cups equal 473.176473 mL (1 cup = 236.5882365 mL).',
} as const;
