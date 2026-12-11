/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Zero-rate lease payment over 36 months',
  inputs: {
    productValue: 100000,
    residualValue: 40000,
    downPayment: 0,
    annualRatePercent: 0,
    paymentCount: 36,
  },
  outputs: {
    monthlyPayment: 1666.6666666666667,
    totalLeaseInstallments: 60000,
    totalPayments: 60000,
    totalInterest: 0,
    totalCostToOwn: 100000,
  },
  prose:
    'A 100000 product with a 40000 residual, 0 down payment, and 0% APR over 36 months has a monthly payment of 1666.6666666666667 and a total cost to own of 100000.',
} as const;
