/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Stock beta matching the benchmark',
  inputs: {
    pairs: [
      { asset: 50, benchmark: 100 },
      { asset: 55, benchmark: 110 },
      { asset: 50, benchmark: 100 },
      { asset: 60, benchmark: 120 },
    ],
  },
  outputs: {
    beta: 1,
    formattedBeta: '1',
  },
  prose:
    'With asset prices 50, 55, 50, 60 and benchmark prices 100, 110, 100, 120, beta is 1.',
} as const;
