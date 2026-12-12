/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '250 pennies to dollars',
  inputs: {
    pennies: 250n,
  },
  outputs: {
    dollarsDisplay: '2.50',
    dollarsCurrency: '$2.50',
  },
  prose:
    '250 pennies equal $2.50 (250 ÷ 100 = 2.50).',
} as const;
