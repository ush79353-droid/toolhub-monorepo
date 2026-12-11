/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lease payment from auto price with money factor',
  inputs: {
    autoPrice: 50000,
    leaseTermMonths: 36,
    moneyFactor: 0.00208,
    downPayment: 10000,
    tradeInValue: 0,
    salesTaxPercent: 7,
    residualValue: 24000,
  },
  outputs: {
    capitalizedCost: 40000,
    monthlyDepreciation: 444.44444444444446,
    monthlyFinanceCharge: 133.11999999999998,
    baseMonthlyPayment: 577.5644444444445,
    monthlySalesTax: 40.429511111111196,
    monthlyPayment: 617.9939555555557,
    totalLeasePayments: 22247.782400000004,
    totalDepreciation: 16000,
    totalFinanceCharge: 4792.319999999999,
    totalSalesTax: 1455.462400000003,
    upfrontCost: 10000,
    totalLeaseCost: 32247.782400000004,
  },
  prose:
    'A $50,000 car leased for 36 months with a 0.00208 money factor, $10,000 down, 7% sales tax, and $24,000 residual has a monthly payment of about $617.99 and a total lease cost of about $32,247.78.',
} as const;
