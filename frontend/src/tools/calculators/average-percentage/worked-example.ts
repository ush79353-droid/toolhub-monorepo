/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simple average of three percentages',
  inputs: {
    mode: 'simple' as const,
    percentages: [80, 90, 70],
    precision: 2 as const,
  },
  outputs: {
    average: 80,
    formattedAverage: '80.00',
    count: 3,
    sum: 240,
    formattedSum: '240.00',
  },
  prose:
    'The simple average of 80%, 90%, and 70% is 80.00%.',
} as const;
