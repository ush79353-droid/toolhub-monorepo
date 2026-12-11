/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Denver HIV Risk Score fixture',
  inputs: {
    ageBand: 'a33to46' as const,
    sex: 'male' as const,
    sexualPractice: 'receptiveAnal' as const,
    otherRisk: 'pastTest' as const,
    race: 'white' as const,
  },
  outputs: {
    score: 37,
    riskLevel: 'moderate',
    prevalencePercent: 0.99,
    recommendation:
      'The patient should be tested at least once, with more testing in the future if needed.',
  },
  prose:
    'Age 33–46, male, receptive anal sex, past HIV testing, and white race score 37 (moderate; cohort screening prevalence 0.99%).',
} as const;
