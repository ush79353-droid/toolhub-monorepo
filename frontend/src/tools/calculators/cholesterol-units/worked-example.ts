/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cholesterol 200 mg/dL to mmol/L',
  inputs: {
    mgDl: 200,
  },
  outputs: {
    mmol: 5.17196793379881,
    display: '5.172',
  },
  prose:
    'Cholesterol of 200 mg/dL converts to 5.172 mmol/L using the factor 38.67.',
} as const;
