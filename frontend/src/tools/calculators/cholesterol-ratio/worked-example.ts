/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FAQ lipid panel in mg/dL',
  inputs: {
    totalCholesterol: 274,
    hdl: 61,
    ldl: 180,
    triglycerides: 150,
    unit: 'mg/dL' as const,
    showTgHdlInMmol: false,
  },
  outputs: {
    tcHdl: 4.491803278688525,
    tgHdl: 2.459016393442623,
    ldlHdl: 2.9508196721311477,
    formattedTcHdl: '4.49',
    formattedTgHdl: '2.46',
    formattedLdlHdl: '2.95',
    tcHdlBand: 'Good (under 5.0)',
    tgHdlBand: 'Elevated (between ideal and high)',
    ldlHdlBand: 'Good (below/at 5.0)',
    tgHdlConvention: 'mg/dL',
  },
  prose:
    'With TC 274, HDL 61, LDL 180, and TG 150 mg/dL, the ratios are TC/HDL 4.49, LDL/HDL 2.95, and TG/HDL 2.46.',
} as const;
