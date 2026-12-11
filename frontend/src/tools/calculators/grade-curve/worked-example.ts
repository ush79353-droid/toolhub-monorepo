/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Linear rescaling of a class low score',
  inputs: {
    oldGrade: 50,
    oldMin: 50,
    oldMax: 80,
    newMin: 0,
    newMax: 100,
  },
  outputs: {
    curved: 0,
  },
  prose:
    'Linearly rescaling a raw score of 50 from a 50–80 range onto 0–100 yields a curved score of 0.',
} as const;
