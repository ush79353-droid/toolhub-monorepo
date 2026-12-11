/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lerner index at price 100 and marginal cost 60',
  inputs: {
    price: 100,
    marginalCost: 60,
    currency: 'PKR' as const,
  },
  outputs: {
    price: 100,
    marginalCost: 60,
    lernerIndex: 0.4,
    currency: 'PKR',
    formattedIndex: '0.40',
  },
  prose:
    'At a price of 100 and marginal cost of 60 (PKR), the Lerner index is 0.4 (formatted 0.40).',
} as const;
