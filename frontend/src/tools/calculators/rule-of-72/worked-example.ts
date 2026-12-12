/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8% growth doubles in 9 periods',
  inputs: {
    increasePercent: '8',
    doublingTime: '',
    lastEdited: 'increase' as const,
  },
  outputs: {
    increasePercent: 8,
    doublingTime: 9,
    exactDoublingTime: 9.006468342000588,
    formattedIncrease: '8',
    formattedDoublingTime: '9',
    formattedExactDoublingTime: '9.0065',
  },
  prose:
    'At about 8% growth per period, the Rule of 72 estimates doubling in roughly 9 periods (exact discrete compound ≈ 9.0065 periods).',
} as const;
