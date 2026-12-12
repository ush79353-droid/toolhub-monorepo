/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Teaching fixture Na 140, glucose 90, BUN 14',
  inputs: {
    sodiumText: '140',
    glucoseText: '90',
    glucoseUnit: 'mg_dl' as const,
    bunText: '14',
    bunUnit: 'mg_dl_bun' as const,
    resultUnit: 'mosm_kg' as const,
  },
  outputs: {
    osmolality: 290,
    formattedOsmolality: '290',
  },
  prose:
    'With sodium 140 mEq/L, glucose 90 mg/dL, and BUN 14 mg/dL, calculated plasma osmolality is 290 mOsm/kg H₂O.',
} as const;
