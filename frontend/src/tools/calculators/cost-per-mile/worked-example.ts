/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cost per mile for a trip',
  inputs: {
    cost: 175,
    distance: 350,
    unit: 'mi' as const,
  },
  outputs: {
    costPerMile: 0.5,
  },
  prose:
    'A trip costing 175 over 350 miles has a cost per mile of 0.5.',
} as const;
