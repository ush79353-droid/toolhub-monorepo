/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Glucose 5 mmol/L to mg/dL',
  inputs: {
    analyte: 'glucose' as const,
    preset: { source: 'mmolL' as const, mmolL: 5, mgDl: null },
  },
  outputs: {
    molarMassGPerMol: 180.156,
    mmolL: 5,
    mgDl: 90.078,
    factor: 18.0156,
    label: 'Glucose (Glu)',
    explanation: '5 mmol/L × 180.156 ÷ 10 = 90.078 mg/dL (Glucose (Glu)).',
  },
  prose:
    'For glucose (molar mass 180.156 g/mol), 5 mmol/L converts to 90.078 mg/dL.',
} as const;
