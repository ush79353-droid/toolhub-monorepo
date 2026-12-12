/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Serum 3.5 − ascites 2.0 g/dL',
  inputs: {
    serum: 3.5,
    ascitic: 2.0,
    unit: 'g/dL' as const,
  },
  outputs: {
    saagGPerDl: 1.5,
    formattedSaag: '1.5',
    band: 'high' as const,
    bandLabel: 'High gradient',
  },
  prose:
    'Serum albumin 3.5 g/dL minus ascitic albumin 2.0 g/dL gives a SAAG of 1.5 g/dL (high gradient).',
} as const;
