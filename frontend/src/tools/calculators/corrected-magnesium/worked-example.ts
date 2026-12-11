/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Normal albumin leaves corrected magnesium unchanged',
  inputs: {
    magnesiumText: '1.4',
    magnesiumUnit: 'meq_l' as const,
    albuminText: '40',
    albuminUnit: 'g_l' as const,
    resultUnit: 'meq_l' as const,
  },
  outputs: {
    magnesiumMmolL: 0.7,
    albuminGL: 40,
    correctedMmolL: 0.7,
    correctedDisplay: 1.4,
    formattedCorrected: '1.4',
  },
  prose:
    'With magnesium 1.4 mEq/L and albumin 40 g/L, Kroll & Elin-adjusted corrected magnesium is 1.4 mEq/L.',
} as const;
