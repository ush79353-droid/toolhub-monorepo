/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Spectra flange size for a 12 mm nipple base',
  inputs: {
    diameterMm: 12,
    diameterUnit: 'mm' as const,
  },
  outputs: {
    flangeSizeMm: 16,
    fitStatus: 'suggested' as const,
    formattedSuggestion: '16 mm',
  },
  prose:
    'A nipple base diameter of 12 mm maps to a Spectra flange size of 16 mm.',
} as const;
