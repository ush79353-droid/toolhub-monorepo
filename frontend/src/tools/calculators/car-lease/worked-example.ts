/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '36-month lease on a $50,000 MSRP car',
  inputs: {
    msrp: 50000,
    negotiatedPrice: 48000,
    leaseTermMonths: 36,
    salesTaxPercent: 5,
    residualFactorPercent: 58,
    moneyFactor: 0.001,
    dealerFee: 0,
    registrationFee: 0,
    downPayment: 0,
    tradeInValue: 0,
    otherReductions: 0,
  },
  outputs: {
    residualValue: 29000,
    netCapitalizedCost: 48000,
    monthlyDepreciation: 527.7777777777778,
    monthlyLeaseFee: 77,
    monthlyBasePayment: 604.7777777777778,
    monthlySalesTax: 30.23888888888889,
    monthlyLeasePayment: 635.0166666666668,
  },
  prose:
    'Leasing a $50,000 MSRP car negotiated to $48,000 for 36 months at a 58% residual and 0.001 money factor yields a monthly lease payment of 635.0166666666668 including 5% sales tax.',
} as const;
