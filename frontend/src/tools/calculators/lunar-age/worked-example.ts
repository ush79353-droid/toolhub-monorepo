/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simplified Chinese age after New Year',
  inputs: {
    currentAge: 24,
    chineseNewYearOccurred: true,
  },
  outputs: {
    chineseAge: 25,
  },
  prose:
    'A current age of 24 after Chinese New Year corresponds to a simplified Chinese age of 25.',
} as const;
