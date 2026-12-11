/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Calcium AI for infant males 0–6 months',
  inputs: {
    ageText: '0.25',
    ageUnit: 'years' as const,
    sex: 'male' as const,
    elementId: 'calcium' as const,
  },
  outputs: {
    recommendationKind: 'ai',
    recommendationAmount: 200,
    recommendationDisplay: '200',
    unit: 'mg',
    ulAmount: 1000,
    ulDisplay: '1,000',
    populationLabel: 'males 0–6 mo',
  },
  prose:
    'For males 0–6 mo, the calcium Adequate Intake (AI) is 200 mg/day and the Tolerable Upper Intake Level is 1,000 mg/day.',
} as const;
