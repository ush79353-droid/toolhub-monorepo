/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cole ETT sizes for a 4-year-old',
  inputs: {
    ageText: '4',
    ageUnit: 'yrs',
  },
  outputs: {
    uncuffedMm: 5,
    cuffedMm: 4,
    insertionDepthCm: 14,
    formattedUncuffed: '5.0',
    formattedCuffed: '4.0',
    formattedDepth: '14',
    ageYears: 4,
  },
  prose:
    'For a 4-year-old, Cole estimates uncuffed ID 5.0 mm, cuffed ID 4.0 mm, and oral insertion depth about 14 cm.',
} as const;
