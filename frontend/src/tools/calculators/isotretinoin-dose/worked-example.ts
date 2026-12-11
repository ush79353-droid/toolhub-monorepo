/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '70 kg at 70 mg/day to 135 mg/kg cumulative',
  inputs: {
    weightText: '70',
    weightUnit: 'kg' as const,
    dailyDoseMgText: '70',
    solveFor: 'duration' as const,
  },
  outputs: {
    weightKg: 70,
    cumulativeMgPerKg: 135,
    totalCumulativeMg: 9450,
    dailyDoseMg: 70,
    durationDays: 135,
    durationWeeks: 19.285714285714285,
  },
  prose:
    'At 70 kg with a planned cumulative 135 mg/kg and a daily dose of 70 mg, the target is 9450 mg and takes about 135 days (19.29 weeks).',
} as const;
