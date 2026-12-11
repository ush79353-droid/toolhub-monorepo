/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3% earnest money on a $300,000 property',
  inputs: {
    propertyPrice: 300000,
    percentage: 3,
  },
  outputs: {
    earnestMoneyAmount: 9000,
    formattedEarnestMoneyAmount: '9,000.00',
  },
  prose:
    'A 3% earnest-money deposit on a $300,000 property is $9,000.00.',
} as const;
