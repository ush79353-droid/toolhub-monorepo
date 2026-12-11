/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5.55 mmol/L to mg/dL',
  inputs: {
    value: 5.55,
    unit: 'mmol/L' as const,
  },
  outputs: {
    mgDl: 99.9999,
  },
  prose:
    'A blood glucose of 5.55 mmol/L converts to 99.9999 mg/dL using the factor 18.018 mg/dL per mmol/L.',
} as const;
