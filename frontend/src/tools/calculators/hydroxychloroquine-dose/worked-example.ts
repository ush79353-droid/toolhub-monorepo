/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '400 mg daily at 80 kg actual body weight',
  inputs: {
    weightText: '80',
    weightUnit: 'kg' as const,
    dailyDoseText: '400',
    doseUnit: 'mg' as const,
  },
  outputs: {
    weightKg: 80,
    dailyDoseMg: 400,
    mgPerKgPerDay: 5,
    thresholdMgPerKg: 5,
    band: 'at_or_above_threshold' as const,
    statusHeadline: 'At or above FDA retinopathy threshold',
  },
  prose:
    'A custom regimen of 400 mg hydroxychloroquine sulfate per day at 80 kg actual body weight is 5 mg/kg/day, at or above the FDA retinopathy threshold of 5 mg/kg/day.',
} as const;
