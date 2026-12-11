/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Medication dose volume from concentration',
  inputs: {
    mode: 'medication' as const,
    source: 'mass' as const,
    massMcg: 500,
    volumeMl: null,
    massUnit: 'mcg' as const,
    volumeUnit: 'mL' as const,
    medicationPreset: 'vitaminB12Example' as const,
    concentrationValue: 1000,
    concentrationUnit: 'mcgPerMl' as const,
    densityValue: 1,
    densityUnit: 'gPerMl' as const,
  },
  outputs: {
    mode: 'medication' as const,
    source: 'mass' as const,
    massMcg: 500,
    volumeMl: 0.5,
    factorLabel: 'Concentration 1000 mcg/mL',
    concentrationMcgPerMl: 1000,
    densityGPerMl: null,
    explanation: '500 mcg ÷ 1000 mcg/mL = 0.5 mL',
  },
  prose:
    'At 1000 mcg/mL, a 500 mcg dose requires 0.5 mL.',
} as const;
