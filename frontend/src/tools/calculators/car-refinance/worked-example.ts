/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Refinance remaining balance to a shorter lower-rate term',
  inputs: {
    balance: 32000,
    currentRatePercent: 8.5,
    currentPaymentCount: 72,
    newRatePercent: 4.5,
    newPaymentCount: 60,
    cashInOut: 0,
    fees: 0,
    financeFees: false,
  },
  outputs: {
    currentMonthlyPayment: 568.9083076886365,
    newMonthlyPayment: 596.576615728544,
    currentTotalInterest: 8961.398153581824,
    newTotalInterest: 3794.5969437126405,
    totalInterestDiff: 5166.801209869183,
    currentTermLabel: '6 yrs',
    newTermLabel: '5 yrs',
  },
  prose:
    'Refinancing a $32,000 balance from 8.5% over 72 months (monthly 568.9083076886365) to 4.5% over 60 months (monthly 596.576615728544) cuts total interest from 8961.398153581824 to 3794.5969437126405.',
} as const;
