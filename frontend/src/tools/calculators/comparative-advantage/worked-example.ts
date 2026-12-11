/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Opportunity cost of Good A',
  inputs: {
    outputA: 100,
    outputB: 80,
  },
  outputs: {
    opportunityCostOfA: 0.8,
  },
  prose:
    'When a country can produce 100 of Good A or 80 of Good B, the opportunity cost of one unit of Good A is 0.8 units of Good B.',
} as const;
