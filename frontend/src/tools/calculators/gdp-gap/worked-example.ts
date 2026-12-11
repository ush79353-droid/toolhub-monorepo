/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Positive output gap from actual and potential GDP',
  inputs: {
    actualGdp: 22,
    potentialGdp: 20,
  },
  outputs: {
    gapPercent: 10,
  },
  prose:
    'When actual GDP is 22 and potential GDP is 20, the GDP gap is 10%.',
} as const;
