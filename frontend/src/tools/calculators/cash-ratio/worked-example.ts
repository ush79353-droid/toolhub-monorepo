/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$75,000 cash vs $100,000 current liabilities',
  inputs: {
    cashAndEquivalents: 75000,
    currentLiabilities: 100000,
  },
  outputs: {
    cashRatio: 0.75,
    display: '0.75',
  },
  prose:
    'With $75,000 cash and equivalents against $100,000 current liabilities, the cash ratio is 0.75.',
} as const;
