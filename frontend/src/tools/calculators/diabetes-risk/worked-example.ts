/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Stern 7.5-year risk for a 50-year-old male',
  inputs: {
    ageYears: 50,
    female: false,
    latinAmerican: false,
    fastingGlucoseMgDl: 100,
    sbpMmHg: 120,
    hdlMgDl: 50,
    bmi: 25,
    familyHistory: false,
  },
  outputs: {
    bmi: 25,
    linearPredictor: -2.1549999999999985,
    probability: 0.10386491551226977,
    percentRisk: 10.386491551226976,
    formattedPercent: '10.4',
  },
  prose:
    'A 50-year-old non-Latin-American male with fasting glucose 100 mg/dL, SBP 120, HDL 50, BMI 25, and no family history has about a 10.4% (10.386491551226976%) Stern 7.5-year diabetes risk.',
} as const;
