/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annualized return from beginning and ending values',
  method: 'values' as const,
  inputs: {
    beginningValue: 100,
    endingValue: 150,
    holdingPeriodYears: 3,
  },
  outputs: {
    annualizedReturnPercent: 14.471424,
    display: '14.471424',
  },
  prose:
    'A beginning value of 100 grows to 150 over 3 years. The annualized return is 14.471424%.',
} as const;
