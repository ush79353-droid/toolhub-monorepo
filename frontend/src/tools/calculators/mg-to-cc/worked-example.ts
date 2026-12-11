/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '200 mg at 50 mg/mL equals 4 cc',
  inputs: {
    mode: 'medication' as const,
    source: 'mass' as const,
    massMg: 200,
    concentrationValue: 50,
    concentrationUnit: 'mgPerMl' as const,
  },
  outputs: {
    massMg: 200,
    volumeCc: 4,
    volumeMl: 4,
    factorMgPerMl: 50,
    explanation: '200 ÷ 50 = 4 cc',
    displayVolume: '4',
  },
  prose:
    'At a concentration of 50 mg/mL, 200 mg of medication equals 4 cc (4 mL).',
} as const;
