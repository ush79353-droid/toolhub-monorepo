/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lowest-risk nine-item DRS profile',
  inputs: {
    fast_food: 'never' as const,
    breads: 'never' as const,
    snacks: 'never' as const,
    processed_meats: 'never' as const,
    sweet_drinks: 'never' as const,
    nuts: 'daily' as const,
    fish: 'daily' as const,
    vegetables: 'daily' as const,
    fruit: 'daily' as const,
  },
  outputs: {
    totalScore: 0,
    formattedScore: '0',
    riskBand: 'low' as const,
    riskLabel: 'Low dietary risk (0–8)',
    complete: true,
    statusHeadline: 'Low dietary risk (0–8)',
    statusDetail: 'Total Diet Risk Score = 0 of 27 (range 0–27).',
  },
  prose:
    'Never eating risk foods and eating nuts, fish, vegetables, and fruit daily yields a Diet Risk Score of 0 (low dietary risk, 0–8).',
} as const;
