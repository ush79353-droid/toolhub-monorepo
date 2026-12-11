/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mitchell & Lipschitz semi-span height',
  inputs: {
    heightStudy: 'mitchellLipschitz' as const,
    semiSpanText: '85',
  },
  outputs: {
    heightCm: 170,
    formattedHeight: '170.0',
  },
  prose:
    'With the Mitchell & Lipschitz method, a semi-span of 85 cm estimates height at 170 cm.',
} as const;
