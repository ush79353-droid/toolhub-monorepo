/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Doubling time from 10400 to 27600 cells in 72 h',
  inputs: {
    n0: 10400,
    nt: 27600,
    timeHours: 72,
  },
  outputs: {
    n0: 10400,
    nt: 27600,
    timeHours: 72,
    growthRate: 0.013555694,
    doublingHours: 51.13328625,
  },
  prose:
    'A culture growing from 10,400 to 27,600 cells in 72 hours has growth rate ≈0.013556 /hr and doubling time ≈51.13 hours.',
} as const;
