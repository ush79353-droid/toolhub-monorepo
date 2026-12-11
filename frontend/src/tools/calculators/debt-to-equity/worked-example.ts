/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Debt-to-equity ratio from liabilities and equity',
  inputs: {
    totalLiabilities: 80000,
    stockholdersEquity: 40000,
  },
  outputs: {
    ratio: 2,
    display: '2.00',
  },
  prose:
    'With total liabilities of 80,000 and stockholders’ equity of 40,000, the debt-to-equity ratio is 2.00.',
} as const;
