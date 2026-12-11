/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FHA loan on a 200000 home with 10% down',
  inputs: {
    homePrice: 200000,
    downPaymentPercent: 10,
    loanTermYears: 30,
    interestRatePercent: 3,
    annualMipPercent: 0.85,
  },
  outputs: {
    totalDownPayment: 20000,
    baseLoanAmount: 180000,
    upfrontMip: 3150.0000000000005,
    monthlyMortgagePayment: 758.8872607130209,
    monthlyMip: 127.5,
    totalFhaLoanAmount: 183150,
    totalMonthlyPayment: 886.3872607130209,
    totalCostOfLoan: 319099.4138566875,
    periodicInterestRatePercent: 0.25,
    numberOfPayments: 360,
  },
  prose:
    'On a 200000 home with 10% down, a 30-year term at 3% interest and 0.85% annual MIP, the base loan is 180000, upfront MIP is 3150.0000000000005, and the total monthly payment is 886.3872607130209.',
} as const;
