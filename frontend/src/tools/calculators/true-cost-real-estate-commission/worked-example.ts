/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'True commission cost on a 300,000 property',
  inputs: {
    propertyPrice: 300000,
    downPayment: 60000,
    sellerCommissionPercent: 6,
    buyerCommissionPercent: 0,
    termYears: 30,
    termMonths: 0,
    interestRatePercent: 7.83,
  },
  outputs: {
    loanAmount: 240000,
    loanCommission: 14400,
    monthlyPayment: 1732.6761739228662,
    monthlyCommission: 103.96057043537196,
    totalPayments: 623763.4226122318,
    apparentCommission: 0,
    commissionAmount: 18000,
    realCommissionCost: 41025.80535673391,
    numberOfPayments: 360,
  },
  prose:
    'On a 300,000 property with 60,000 down, 6% seller commission, and a 30-year loan at 7.83%, the 18,000 commission has a true financed cost of about 41,025.81.',
} as const;
