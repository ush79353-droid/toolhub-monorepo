/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Double bacteria count in 5 hours',
  inputs: {
    n0: 100,
    nt: 200,
    timeHours: 5,
  },
  outputs: {
    n0: 100,
    nt: 200,
    timeHours: 5,
    growthRate: 0.1386294361,
    doublingHours: 5,
    interpretation: 'N(t)=200; r=0.138629; Td≈5 h.',
  },
  prose:
    'Starting at 100 cells and reaching 200 in 5 hours gives growth rate 0.1386294361 per hour and doubling time 5 hours.',
} as const;
