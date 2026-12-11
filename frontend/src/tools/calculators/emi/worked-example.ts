/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '500000 principal at 10% for 60 months',
  inputs: {
    principal: 500000,
    annualInterestRate: 10,
    loanTermMonths: 60,
  },
  outputs: {
    monthlyEMI: 10623.522355634166,
    totalInterest: 137411.34133804997,
    totalPayable: 637411.34133805,
    principal: 500000,
    totalPayments: 60,
  },
  prose:
    'A loan of 500000 at 10% annual interest over 60 months has a monthly EMI of 10623.522355634166, with total interest 137411.34133804997 and total payable 637411.34133805.',
} as const;
