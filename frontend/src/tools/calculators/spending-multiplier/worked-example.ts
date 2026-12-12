/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'MPC 0.6 with $1,000,000 autonomous spending',
  inputs: {
    mpc: 0.6,
    autonomousSpendingChange: 1_000_000,
  },
  outputs: {
    mps: 0.4,
    multiplier: 2.5,
    outputChange: 2_500_000,
    formattedMultiplier: '2.50×',
  },
  prose:
    'With a marginal propensity to consume of 0.60, the spending multiplier is 2.50×, so a $1,000,000 autonomous spending change raises equilibrium output by $2,500,000.',
} as const;
