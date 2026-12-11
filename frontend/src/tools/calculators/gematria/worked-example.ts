/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simple gematria of CAT',
  inputs: {
    text: 'CAT',
    system: 'simple' as const,
  },
  outputs: {
    system: 'simple' as const,
    total: 24,
    countedCount: 3,
  },
  prose:
    'In the simple gematria system, the word CAT has a total value of 24.',
} as const;
