/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female 40 y, 165 cm, measured = predicted',
  inputs: {
    sex: 'female' as const,
    ageYears: 40,
    height: 165,
    heightUnit: 'cm' as const,
    ethnicity: 'caucasian' as const,
    measuredPef: 427.12870499999997,
    personalBest: null,
    pefMax: null,
    pefMin: null,
    estimatedUnit: 'L/s' as const,
    measuredUnit: 'L/min' as const,
    personalBestUnit: 'L/s' as const,
    maxUnit: 'L/s' as const,
    minUnit: 'L/s' as const,
  },
  outputs: {
    estimatedPefLs: 7.11881175,
    percentOfEstimated: 100,
    formattedEstimated: '7.12 L/s',
    formattedPercentEstimated: '100%',
    equationLabel: 'Hankinson NHANES III 1999 (caucasian)',
  },
  prose:
    'A 40-year-old Caucasian woman 165 cm tall has predicted PEF 7.12 L/s; measuring 427.13 L/min equals 100% of estimated.',
} as const;
