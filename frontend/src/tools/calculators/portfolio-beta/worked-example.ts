/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three-stock portfolio beta',
  inputs: {
    stocks: [
      { id: 'a', label: 'Stock 1', beta: 1.2, weightPercent: 50 },
      { id: 'b', label: 'Stock 2', beta: 0.8, weightPercent: 30 },
      { id: 'c', label: 'Stock 3', beta: 1.5, weightPercent: 20 },
    ],
  },
  outputs: {
    totalWeightPercent: 100,
    portfolioBeta: 1.14,
    isFullyAllocated: true,
  },
  prose:
    'A portfolio of Stock 1 (beta 1.2 at 50%), Stock 2 (beta 0.8 at 30%), and Stock 3 (beta 1.5 at 20%) has a portfolio beta of 1.14.',
} as const;
