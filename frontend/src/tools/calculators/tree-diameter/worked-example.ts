/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Circumference 3 cm single stem',
  inputs: {
    circumferenceCm: '3',
    barkThicknessCm: '',
    showBarkSingle: false,
    stem1: '0',
    stem2: '0',
    stem3: '0',
    stem4: '0',
    stem5: '0',
    stem6: '0',
    barkThicknessMultiCm: '',
    showBarkMulti: false,
  },
  outputs: {
    diameterCm: 0.9549,
    diameterUnderBarkCm: null,
    multiDiameterCm: 0,
    multiDiameterUnderBarkCm: null,
    interpretation:
      'Single-stem DBH ≈ 0.9549 cm; multi-stem equivalent ≈ 0 cm.',
  },
  prose:
    'A tree circumference of 3 cm gives a single-stem diameter of about 0.9549 cm (d = c/π).',
} as const;
