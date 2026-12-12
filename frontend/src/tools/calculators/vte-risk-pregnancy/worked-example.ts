/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Antenatal age over 35 plus smoker',
  inputs: {
    situation: 'pregnant' as const,
    preExisting: {
      ageOver35: true,
      smoker: true,
    },
  },
  outputs: {
    totalScore: 2,
    obesityPoints: 0,
  },
  prose:
    'For a pregnant patient over 35 who smokes, the RCOG appendix score is 2 (1 point each), below the antenatal prophylaxis consideration thresholds.',
} as const;