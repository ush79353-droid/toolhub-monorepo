/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Buy 100, sell 120 with dividend 5',
  inputs: {
    boughtPrice: 100,
    currentPrice: 120,
    dividendIncome: 5,
    currency: 'PKR' as const,
  },
  outputs: {
    capitalGainsYieldPercent: 20,
    dividendYieldPercent: 5,
    holdingPeriodReturnPercent: 25,
    formattedCapitalGainsYield: '20',
    formattedDividendYield: '5',
    formattedHoldingPeriodReturn: '25',
  },
  prose:
    'Buying at 100 and holding at 120 with dividend income of 5 yields a 20% capital gains yield, 5% dividend yield, and 25% holding period return.',
} as const;
