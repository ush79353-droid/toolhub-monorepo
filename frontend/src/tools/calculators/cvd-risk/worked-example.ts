/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10-year Framingham CVD risk for a 55-year-old man',
  inputs: {
    sex: 'male' as const,
    ageYears: 55,
    totalCholMgDl: 200,
    hdlMgDl: 45,
    sbpMmHg: 130,
    treatedHypertension: false,
    smoker: false,
    diabetes: false,
  },
  outputs: {
    riskPercent: 12.148639774148762,
    formattedRiskPercent: '12.1',
  },
  prose:
    'A 55-year-old man with total cholesterol 200 mg/dL, HDL 45 mg/dL, untreated SBP 130 mmHg, and no smoking or diabetes has an estimated 10-year Framingham CVD risk of 12.1%.',
} as const;
