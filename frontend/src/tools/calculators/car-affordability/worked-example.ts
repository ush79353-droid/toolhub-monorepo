/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Affordability at $500/month for 60 months',
  inputs: {
    monthlyPayment: 500,
    availableMoney: 5000,
    tradeInValue: 3000,
    annualInterestRate: 6,
    loanTermMonths: 60,
    includeAdditionalCosts: false,
    salesTaxRatePercent: 0,
    dealerFees: 0,
    registrationFees: 0,
    otherUpfrontCosts: 0,
    downPayment: null,
    currency: 'USD' as const,
  },
  outputs: {
    loanAmount: 25862.78,
    maximumCarValue: 33862.78,
    totalInterestPaid: 4137.22,
  },
  prose:
    'A $500 monthly payment for 60 months at 6% APR, plus $5,000 cash and a $3,000 trade-in, supports a loan of $25,862.78 and a maximum car value of $33,862.78.',
} as const;
