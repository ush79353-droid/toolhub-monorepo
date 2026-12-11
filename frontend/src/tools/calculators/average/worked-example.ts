/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Arithmetic average of three numbers',
  inputs: {
    numbers: '10, 20, 30',
  },
  outputs: {
    sum: 60,
    count: 3,
    average: 20,
    formattedAverage: '20',
    formattedSum: '60',
  },
  prose:
    'The arithmetic average of 10, 20, and 30 is 20 (sum 60 ÷ count 3).',
} as const;
