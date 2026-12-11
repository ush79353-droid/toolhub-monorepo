/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Markup from cost and revenue',
  inputs: {
    cost: 50,
    revenue: 70,
    authoritativeFields: ['cost', 'revenue'] as const,
  },
  outputs: {
    cost: 50,
    markupPercentage: 40,
    revenue: 70,
    profit: 20,
  },
  prose:
    'A unit cost of 50 sold for 70 is a 40% markup and a profit of 20.',
} as const;
