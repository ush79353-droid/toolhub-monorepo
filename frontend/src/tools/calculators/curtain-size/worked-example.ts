/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Effective rod width with side extensions',
  inputs: {
    windowWidthCm: 150,
    rodExtensionPerSideCm: 15,
  },
  outputs: {
    effectiveRodWidthCm: 180,
  },
  prose:
    'A 150 cm window with 15 cm rod extension on each side needs an effective rod width of 180 cm.',
} as const;
