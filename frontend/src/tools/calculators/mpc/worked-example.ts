/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'MPC from ΔC and ΔYd with consumption',
  inputs: {
    changeInConsumption: 600,
    changeInDisposableIncome: 1000,
    autonomousConsumption: 18000,
    disposableIncome: 40000,
  },
  outputs: {
    mpc: 0.6,
    consumerSpending: 42000,
    mps: 0.4,
    spendingMultiplier: 2.5,
    breakEvenIncome: 45000,
  },
  prose:
    'When consumption rises by 600 as disposable income rises by 1000, MPC is 0.6; with autonomous consumption 18000 and disposable income 40000, consumer spending is 42000, MPS is 0.4, the spending multiplier is 2.5, and break-even income is 45000.',
} as const;
