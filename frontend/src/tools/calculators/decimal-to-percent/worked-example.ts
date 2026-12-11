/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Decimal 0.75 to percent',
  inputs: {
    decimal: 0.75,
    precision: 2,
  },
  outputs: {
    decimal: 0.75,
    formattedDecimal: '0.75',
    percentage: 75,
    formattedPercentage: '75.00',
    explanation: '0.75 × 100 = 75.00%',
  },
  prose:
    'A decimal of 0.75 converts to 75.00% (0.75 × 100 = 75.00%).',
} as const;
