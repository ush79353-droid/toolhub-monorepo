/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EBIT over interest expense',
  inputs: {
    ebit: 400000,
    interestExpense: 100000,
  },
  outputs: {
    coverageRatio: 4,
    display: '4.00',
  },
  prose:
    'With EBIT of 400,000 and interest expense of 100,000, the interest coverage ratio is 4.00.',
} as const;
