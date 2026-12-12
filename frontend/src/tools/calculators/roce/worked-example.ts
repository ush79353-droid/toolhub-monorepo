/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ROCE from assets method with EBIT 100',
  inputs: {
    method: 'assets' as const,
    ebit: 100,
    totalAssets: 1000,
    currentLiabilities: 0,
    totalEquity: 0,
    nonCurrentLiabilities: 0,
    currency: 'USD' as const,
  },
  outputs: {
    capitalEmployed: 1000,
    rocePercent: 10,
    formattedCapitalEmployed: '1,000.00',
    formattedRoce: '10',
  },
  prose:
    'With EBIT of 100 and capital employed of 1,000 (assets method: 1,000 total assets minus 0 current liabilities), ROCE is 10%.',
} as const;
