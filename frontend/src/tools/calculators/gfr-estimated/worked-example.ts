/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CKD-EPI eGFR for a 50-year-old woman',
  inputs: {
    markerMode: 'creatinine' as const,
    sex: 'female' as const,
    ethnicity: 'other' as const,
    ageYearsText: '50',
    creatinineText: '1.0',
    creatinineUnit: 'mg_dl' as const,
    cystatinText: '',
    cystatinUnit: 'mg_l' as const,
  },
  outputs: {
    primaryEgfr: 68.6,
    primaryFormatted: '68.6',
    band: 'mild' as const,
    bandLabel: '60 – 89 — Mildly decreased',
  },
  prose:
    'A 50-year-old woman with serum creatinine 1.0 mg/dL has a primary CKD-EPI 2021 eGFR of 68.6 mL/min/1.73 m² (60 – 89 — Mildly decreased).',
} as const;
