/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Quarterly dividend yield',
  inputs: {
    dividendsPerPeriod: 2.5,
    paymentsPerYear: 4,
    sharePrice: 100,
  },
  outputs: {
    annualDividends: 10,
    dividendYieldPercent: 10,
  },
  prose:
    'With dividends of 2.5 paid quarterly at a share price of 100, annual dividends are 10 and the dividend yield is 10%.',
} as const;
