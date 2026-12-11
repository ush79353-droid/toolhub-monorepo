/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8-year-old, 21 kg single and daily ceilings',
  inputs: {
    age: '8',
    ageUnit: 'yrs' as const,
    weight: '21',
    weightUnit: 'kg' as const,
  },
  outputs: {
    status: 'ready' as const,
    ageYears: 8,
    weightKg: 21,
    singleDoseMg: 315,
    dailyDoseMg: 1260,
    formattedSingleDose: '315',
    formattedDailyDose: '1,260',
  },
  prose:
    'For an 8-year-old weighing 21 kg, the educational single dose ceiling is 315 mg and the daily ceiling is 1,260 mg.',
} as const;
