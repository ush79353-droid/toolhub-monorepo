/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Balance-sheet accrual ratio',
  inputs: {
    changeInNOA: 500000,
    averageNOA: 3250000,
  },
  outputs: {
    accrualRatio: 0.15384615384615385,
    accrualRatioPercent: 15.384615384615385,
  },
  prose:
    'A 500,000 increase in net operating assets over average NOA of 3,250,000 gives a balance-sheet accrual ratio of 0.15384615384615385 (15.384615384615385%).',
} as const;
