/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Low-risk HEART score age 30',
  inputs: {
    ageYears: '30',
    ecg: 'normal' as const,
    history: 'slightlyOrNonSuspicious' as const,
    troponin: 'belowCutoff' as const,
    riskFactors: 'none' as const,
    ageYearsNumber: 30,
  },
  outputs: {
    totalScore: 0,
    formattedTotalScore: '0',
    componentSummary: 'H(0) + E(0) + A(0) + R(0) + T(0) = 0.',
  },
  prose:
    'A 30-year-old with a slightly or non-suspicious history, normal ECG, no risk factors, and troponin below cutoff scores HEART 0 (H0 + E0 + A0 + R0 + T0).',
} as const;
