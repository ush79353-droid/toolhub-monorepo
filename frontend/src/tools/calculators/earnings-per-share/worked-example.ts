/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Basic EPS after preferred dividends',
  inputs: {
    netIncome: 13120000000,
    preferredDividends: 200000000,
    commonShares: 333400000,
  },
  outputs: {
    earningsAvailableToCommon: 12920000000,
    earningsPerShare: 38.752249550089985,
    formattedEarningsAvailable: '12,920,000,000.00',
    formattedEps: '38.7522',
  },
  prose:
    'With $13,120,000,000 net income, $200,000,000 preferred dividends, and 333,400,000 common shares, basic EPS is $38.7522.',
} as const;
