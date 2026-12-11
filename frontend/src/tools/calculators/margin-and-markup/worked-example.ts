/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20% margin on a $100 cost',
  inputs: {
    cost: 100,
    marginPercent: 20,
    driver: 'margin' as const,
  },
  outputs: {
    marginPercent: 20,
    markupPercent: 25,
    revenue: 125,
    profit: 25,
  },
  prose:
    'A cost of 100 with a 20% margin implies 25% markup, revenue of 125, and profit of 25.',
} as const;
