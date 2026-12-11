/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Debt-to-capital ratio from debt and equity',
  inputs: {
    interestBearingDebt: 40000,
    shareholdersEquity: 60000,
  },
  outputs: {
    ratio: 0.4,
    display: '0.40',
  },
  prose:
    'With interest-bearing debt of 40,000 and shareholders’ equity of 60,000, the debt-to-capital ratio is 0.40.',
} as const;
