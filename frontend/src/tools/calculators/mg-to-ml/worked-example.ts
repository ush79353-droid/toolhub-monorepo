/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 mg of water equals 1 mL',
  inputs: {
    mode: 'density' as const,
    substance: 'water' as const,
    source: 'mass' as const,
    massMg: 1000,
  },
  outputs: {
    massMg: 1000,
    volumeMl: 1,
    factorMgPerMl: 1000,
    displayVolume: '1',
  },
  prose:
    'Using water density (1000 mg/mL), 1000 mg equals 1 mL.',
} as const;
