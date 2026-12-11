/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Output gap from unemployment gap',
  inputs: {
    unemploymentRate: 7,
    naturalUnemploymentRate: 5,
    okunCoefficient: 2,
  },
  outputs: {
    unemploymentGap: 2,
    outputGap: -4,
  },
  prose:
    'With unemployment at 7%, natural unemployment at 5%, and Okun’s coefficient 2, the unemployment gap is 2 percentage points and the output gap is −4%.',
} as const;
