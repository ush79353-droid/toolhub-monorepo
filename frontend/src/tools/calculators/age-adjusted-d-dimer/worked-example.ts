/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FEU age-adjusted cutoff for a 60-year-old',
  inputs: {
    ageYearsText: '60',
    assayUnit: 'FEU' as const,
  },
  outputs: {
    cutoffMicrogPerLiter: 600,
    cutoffMicrogPerMilliliter: 0.6,
    usesAgeAdjustment: true,
    statusDetail: 'FEU: 600 µg/L (= 0.6 µg/mL) for age 60 (>50, age×10).',
  },
  prose:
    'For a 60-year-old with a FEU assay, the age-adjusted D-dimer cutoff is 600 µg/L (0.6 µg/mL).',
} as const;
