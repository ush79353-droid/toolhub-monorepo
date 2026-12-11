/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male AUDIT-C negative screen scoring 2',
  inputs: {
    sex: 'male' as const,
    frequency: 'monthly_or_less' as const,
    quantity: 'three_or_four' as const,
    binge: 'never' as const,
  },
  outputs: {
    score: 2,
    frequencyPoints: 1,
    quantityPoints: 1,
    bingePoints: 0,
    screenBand: 'negative' as const,
    threshold: 4,
    statusHeadline: 'AUDIT-C score 2 / 12',
    statusDetail:
      'Score <4 is a negative screen for this sex at the common teaching cut-point. Patterns can still warrant clinician review.',
  },
  prose:
    'A male respondent scoring monthly or less, 3–4 drinks, and never bingeing totals AUDIT-C 2 / 12, a negative screen below the threshold of 4.',
} as const;
