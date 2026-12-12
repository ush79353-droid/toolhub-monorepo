/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PMI on a 10% down conventional loan',
  inputs: {
    homePrice: 400000,
    downPaymentAmount: 40000,
    annualPmiRatePercent: 0.5,
  },
  outputs: {
    mortgageAmount: 360000,
    loanToValueRatio: 90,
    annualPmi: 1800,
    monthlyPmi: 150,
    applicability: 'mayBeRequired',
  },
  prose:
    'A $400,000 home with a $40,000 down payment (10%) leaves a $360,000 mortgage at 90% LTV; at a 0.5% annual PMI rate, PMI is $1,800 per year or $150 per month and may be required.',
} as const;
