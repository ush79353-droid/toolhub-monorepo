/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fe 100 µg/dL with TIBC 400 µg/dL',
  inputs: {
    method1Open: true,
    fe1Text: '100',
    fe1Unit: 'ug_dl' as const,
    tibcText: '400',
    tibcUnit: 'ug_dl' as const,
    method2Open: true,
    fe2Text: '',
    fe2Unit: 'ug_dl' as const,
    tfText: '',
    tfUnit: 'mg_dl' as const,
  },
  outputs: {
    tsat1: 25,
    formattedTsat1: '25',
    tsat2: null,
    formattedTsat2: '',
    statusHeadline: 'Transferrin saturation',
    statusDetail: 'Method 1 (Fe / TIBC) result shown.',
  },
  prose:
    'With serum iron 100 µg/dL and TIBC 400 µg/dL, transferrin saturation is 25%.',
} as const;
