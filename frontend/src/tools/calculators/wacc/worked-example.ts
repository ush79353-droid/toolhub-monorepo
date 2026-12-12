/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '700k equity and 500k debt with tax shield',
  inputs: {
    costOfEquity: 0.15,
    equity: 700_000,
    costOfDebt: 0.08,
    debt: 500_000,
    taxRate: 0.2,
  },
  outputs: {
    totalCapital: 1_200_000,
    equityWeight: 0.5833333333333334,
    debtWeight: 0.4166666666666667,
    afterTaxCostOfDebt: 0.064,
    wacc: 0.11416666666666668,
    formattedWacc: '11.42%',
  },
  prose:
    'With $700,000 equity at 15%, $500,000 debt at 8%, and a 20% tax rate, WACC is about 11.42% on $1.2 million total capital.',
} as const;