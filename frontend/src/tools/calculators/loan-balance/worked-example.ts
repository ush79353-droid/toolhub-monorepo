/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Remaining balance after three years',
  inputs: {
    loanAmount: 100000,
    interestRatePercent: 6,
    termYears: 10,
    termMonths: 0,
    periodYears: 3,
    periodMonths: 0,
  },
  outputs: {
    loanRemaining: 75996.9113062557,
    monthlyPayment: 1110.205019416512,
    termMonthsTotal: 120,
    elapsedMonths: 36,
  },
  prose:
    'A $100,000 loan at 6% for 10 years has a monthly payment of about $1,110.21; after 3 years the remaining balance is about $75,996.91.',
} as const;
