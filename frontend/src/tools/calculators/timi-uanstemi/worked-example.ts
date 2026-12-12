/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'TIMI UA/NSTEMI with no risk factors',
  inputs: {
    ageGe65: 'no' as const,
    cadRiskFactorsGe3: 'no' as const,
    knownCadStenosisGe50: 'no' as const,
    aspirinPast7Days: 'no' as const,
    severeAnginaGe2In24h: 'no' as const,
    stDeviation: 'no' as const,
    positiveCardiacMarker: 'no' as const,
  },
  outputs: {
    score: 0,
    formattedScore: '0',
    publishedEventRatePercent: 4.7,
    displayEventRatePercent: 5,
    formattedDisplayEventRate: '5%',
  },
  prose:
    'With all seven TIMI UA/NSTEMI factors No, the score is 0 and the 14-day composite event risk displays as 5% (published 4.7% for the 0/1 band).',
} as const;
