/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Logistic carrying capacity from growth rate',
  inputs: {
    individualsN: '100',
    changeCp: '25',
    rateR: '0.5',
  },
  outputs: {
    carryingCapacityK: 200,
    interpretation: 'K ≈ 200 individuals (logistic: Cp = rN(1 − N/K)).',
  },
  prose:
    'With N = 100, population change Cp = 25, and intrinsic rate r = 0.5, logistic carrying capacity K is 200 individuals.',
} as const;
