/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Five people in good light',
  inputs: {
    people: 5,
    light: 'good' as const,
    pOpen: 0.958333333333,
    chartLower: 1,
    chartUpper: 50,
    confidence: 0.99,
  },
  outputs: {
    pBlink: 0.0416666666667,
    ps: 0.80831934297,
    pf: 0.19168065703,
    photosNeeded: 3,
    atLeastOneSuccess: 0.99295737007,
  },
  prose:
    'For a group of 5 people in good light (individual eyes-open probability ≈ 0.9583), the blink-free chance is about 80.83%, so you need 3 photos to be 99% sure of one good shot.',
} as const;
