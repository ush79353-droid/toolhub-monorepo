/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bedside Schwartz from height and creatinine',
  inputs: {
    sex: 'female' as const,
    heightCm: 100,
    scrMgDl: 1,
    cystatinMgL: null,
    bunMgDl: null,
  },
  outputs: {
    bedsideValue: 41.3,
    bedsideAvailable: true,
    cystatinOnlyAvailable: false,
    combinedAvailable: false,
  },
  prose:
    'For a girl 100 cm tall with serum creatinine 1 mg/dL, bedside Schwartz eGFR is 41.3 mL/min/1.73 m²; cystatin-only and combined equations are unavailable without cystatin C and BUN.',
} as const;
