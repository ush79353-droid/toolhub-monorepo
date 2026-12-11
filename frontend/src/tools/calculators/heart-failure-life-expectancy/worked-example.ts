/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Low-risk MAGGIC score 0 survival',
  inputs: {
    sex: 'female' as const,
    ageYears: 50,
    efPercent: 55,
    nyhaClass: 'I' as const,
    creatinineUmolL: 80,
    bmiKgM2: 30,
    systolicMmHg: 150,
    diabetes: false,
    betaBlockerPrescribed: true,
    aceiArbPrescribed: true,
    hfDurationGt18Months: false,
    currentSmoker: false,
    copd: false,
  },
  outputs: {
    maggicScore: 0,
    mortality1Year: 0.015,
    mortality3Year: 0.039,
    survival1YearPercent: 98.5,
    survival3YearPercent: 96.1,
    formattedScore: '0',
    formattedSurvival1Year: '98.5',
    formattedSurvival3Year: '96.1',
  },
  prose:
    'A 50-year-old woman with EF 55%, NYHA I, creatinine 80 µmol/L, BMI 30, and systolic BP 150 mmHg on beta-blocker and ACE-I/ARB scores MAGGIC 0, with 98.5% 1-year and 96.1% 3-year survival.',
} as const;
