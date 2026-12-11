/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Perfect Berg Balance Scale score',
  inputs: {
    scores: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
  },
  outputs: {
    total: 56,
    band: 'low' as const,
    bandLabel: '41–56 — commonly discussed as low fall risk (educational)',
  },
  prose:
    'Scoring 4 on all 14 Berg Balance Scale items yields a total of 56, commonly discussed as low fall risk (educational bands).',
} as const;
