/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Brock model baseline solid 4 mm nodule',
  inputs: {
    ageText: '62',
    sex: 'male' as const,
    emphysema: 'no' as const,
    familyHistory: 'no' as const,
    spiculation: 'no' as const,
    upperLobe: 'no' as const,
    countText: '4',
    sizeText: '4',
    noduleType: 'solid' as const,
  },
  outputs: {
    logOdds: -6.789200000453395,
    probabilityPercent: 0.11246029530452735,
    formattedLogOdds: '-6.7892',
    formattedProbability: '0.11',
  },
  prose:
    'A 62-year-old male with four solid 4 mm nodules and no other Brock risk factors has an estimated malignancy probability of 0.11%.',
} as const;
