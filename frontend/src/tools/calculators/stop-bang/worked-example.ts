/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'STOP-Bang score with all eight items yes',
  inputs: {
    isMale: true,
    bmi: 36,
    ageOver50: true,
    neckLarge: true,
    highBloodPressure: true,
    observedApnea: true,
    loudSnoring: true,
    daytimeTired: true,
  },
  outputs: {
    score: 8,
    bmi: 36,
    bmiOver35: true,
    isMale: true,
    risk: 'high' as const,
    riskLabel: 'OSA — high risk (screening)',
    alternativeHighRisk: true,
  },
  prose:
    'Answering Yes to all eight STOP-Bang items (including BMI 36) yields a score of 8 and high OSA screening risk.',
} as const;
