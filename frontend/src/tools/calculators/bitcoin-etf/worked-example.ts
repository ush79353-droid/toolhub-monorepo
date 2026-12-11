/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One-year Bitcoin ETF with 10% expected return',
  inputs: {
    investmentAmount: 1000,
    durationYears: 1,
    expenseRatioPercent: 0,
    otherCosts: 0,
    expectedReturnPercent: 10,
    currency: 'PKR' as const,
  },
  outputs: {
    effectiveReturnPercent: 10,
    futureValue: 1100,
    totalCost: 0,
    netInvested: 1000,
    formattedEffectiveReturn: '10',
    formattedFutureValue: '1,100.00',
    formattedTotalCost: '0.00',
  },
  prose:
    'A PKR 1,000 Bitcoin ETF investment held 1 year at 10% expected return with no expense ratio or other costs grows to PKR 1,100.00 (effective return 10%).',
} as const;
