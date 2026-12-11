/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Finnegan NAS score with continuous cry',
  inputs: {
    cry: 'continuous' as const,
    sleep: 'normal' as const,
    moro: 'normal' as const,
    tremors: 'none' as const,
    increasedTone: false,
    excoriations: false,
    myoclonicJerks: false,
    generalizedConvulsions: false,
    temperature: 'normal' as const,
    respiration: 'normal' as const,
    sweating: false,
    yawning: false,
    mottling: false,
    nasalStuffiness: false,
    sneezing: false,
    nasalFlaring: false,
    excessiveSucking: false,
    poorFeeding: false,
    regurgitation: false,
    projectileVomiting: false,
    stools: 'normal' as const,
  },
  outputs: {
    totalScore: 3,
  },
  prose:
    'With continuous cry as the only scored finding on the Modified Finnegan NAS chart, the total score is 3.',
} as const;
