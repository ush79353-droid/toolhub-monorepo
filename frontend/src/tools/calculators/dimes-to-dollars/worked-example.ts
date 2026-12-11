/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 dime to dollars',
  inputs: {
    dimes: 1,
  },
  outputs: {
    cents: 10,
    dollarsDisplay: '0.10',
    dollarsCurrency: '$0.10',
    wholeDimes: 1,
    remainderCents: 0,
    exact: true,
    dimesDisplay: '1',
  },
  prose:
    '1 dime equals $0.10 (10 cents).',
} as const;
