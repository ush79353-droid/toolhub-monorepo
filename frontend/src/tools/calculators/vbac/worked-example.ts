/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Grobman Table 3 example 7 (baseline)',
  inputs: {
    ageYears: '30',
    heightValue: '156',
    heightUnit: 'cm' as const,
    weightValue: '71',
    weightUnit: 'kg' as const,
    arrestIndicationForPriorCesarean: false,
    priorVaginalHistory: 'none' as const,
    treatedChronicHypertension: false,
  },
  outputs: {
    probabilityPercent: 59.6282699296788,
    formattedProbability: '59.6%',
    formattedBmi: '29.2',
  },
  prose:
    'A 30-year-old at 156 cm and 71 kg with no prior vaginal delivery, no arrest indication, and no treated chronic hypertension has an estimated VBAC success probability of 59.6%.',
} as const;