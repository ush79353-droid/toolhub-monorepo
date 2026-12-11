/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '45-year-old man, untreated SBP 130',
  inputs: {
    ageYears: 45,
    sex: 'male' as const,
    bpTreatment: 'no' as const,
    sbpMmHg: 130,
    totalCholesterolMgDl: 180,
    hdlCholesterolMgDl: 50,
    smoker: 'no' as const,
  },
  outputs: {
    totalPoints: 7,
    agePoints: 3,
    totalCholesterolPoints: 3,
    hdlPoints: 0,
    sbpPoints: 1,
    smokingPoints: 0,
    formattedPoints: '7 pts',
    tenYearRiskLabel: '3%',
  },
  prose:
    'A 45-year-old nonsmoking man with untreated SBP 130 mmHg, total cholesterol 180 mg/dL, and HDL 50 mg/dL scores 7 points (about 3% 10-year hard CHD risk).',
} as const;
