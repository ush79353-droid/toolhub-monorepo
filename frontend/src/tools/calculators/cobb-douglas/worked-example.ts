/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'A=2, L=100, K=50, α=0.6, β=0.4',
  inputs: {
    totalFactorProductivity: 2,
    labor: 100,
    laborElasticity: 0.6,
    capital: 50,
    capitalElasticity: 0.4,
  },
  outputs: {
    totalProduction: 151.5716566510398,
    returnsToScaleSum: 1,
    returnsToScaleType: 'constant',
    marginalProductOfLabor: 0.9094299399062388,
    marginalProductOfCapital: 1.2125732532083184,
    averageProductOfLabor: 1.515716566510398,
    averageProductOfCapital: 3.031433133020796,
  },
  prose:
    'With A=2, L=100, K=50, α=0.6 and β=0.4, total production is about 151.57 under constant returns to scale.',
} as const;
