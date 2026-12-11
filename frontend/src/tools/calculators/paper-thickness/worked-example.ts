/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '50 mm stack of 500 sheets',
  inputs: {
    mode: 'sheetThickness' as const,
    stackMm: 50,
    sheets: 500,
  },
  outputs: {
    sheetMm: 0.1,
    caliperPt: 3.9370078740157486,
    explanation: 't = T / N = 50 mm / 500 = 0.1 mm.',
  },
  prose:
    'A 50 mm stack of 500 sheets has a sheet thickness of 0.1 mm (about 3.937 pt paper caliper).',
} as const;
