/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Average variable cost from total VC and output',
  inputs: {
    variableCosts: 60000,
    totalOutput: 240,
  },
  outputs: {
    averageVariableCost: 250,
  },
  prose:
    'With variable costs of 60,000 and total output of 240 units, average variable cost is 250 per unit.',
} as const;
