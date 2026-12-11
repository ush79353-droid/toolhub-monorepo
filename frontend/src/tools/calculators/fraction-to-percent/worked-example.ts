/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fraction 3/4 as a percent',
  inputs: {
    numerator: 3,
    denominator: 4,
    precision: 2,
  },
  outputs: {
    percentage: 75,
    formattedPercentage: '75.00',
    decimal: 0.75,
    formattedDecimal: '0.75',
    originalLabel: '3/4',
    simplifiedLabel: '3/4',
  },
  prose:
    'The fraction 3/4 equals 0.75 as a decimal and 75.00% as a percentage.',
} as const;
