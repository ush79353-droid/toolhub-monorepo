/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult CPP from measured MAP and ICP',
  inputs: {
    ageGroup: '18+' as const,
    mapMmHg: 90,
    icpMmHg: 15,
    mapSource: 'measured' as const,
  },
  outputs: {
    mapMmHg: 90,
    icpMmHg: 15,
    cppMmHg: 75,
    mapSource: 'measured' as const,
    formattedMap: '90',
    formattedIcp: '15',
    formattedCpp: '75',
    ageGroup: '18+' as const,
    referenceBandLabel: '60–80 mmHg (18 years or older, educational)',
    referenceLowMmHg: 60,
    referenceHighMmHg: 80,
  },
  prose:
    'With a measured MAP of 90 mmHg and ICP of 15 mmHg in an adult (18+), CPP is 75 mmHg (educational reference band 60–80 mmHg).',
} as const;
