/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly compounding APY on a $10,000 deposit',
  inputs: {
    initialDeposit: 10000,
    aprPercent: 5,
    compoundFrequency: 'monthly' as const,
    term: 1,
    termUnit: 'yrs' as const,
    currency: 'USD' as const,
  },
  outputs: {
    apyPercent: 5.116189788173298,
    finalDeposit: 10511.61897881733,
    formattedApyPercent: '5.116',
    formattedFinalDeposit: '10,511.62',
    compoundsPerYear: 12,
    termYears: 1,
  },
  prose:
    'A $10,000 deposit at 5% APR compounded monthly for 1 year yields an APY of 5.116% and a final balance of $10,511.62.',
} as const;
