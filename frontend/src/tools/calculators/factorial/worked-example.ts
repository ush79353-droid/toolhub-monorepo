/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 factorial',
  inputs: {
    n: 5,
  },
  outputs: {
    value: '120',
    notation: '5!',
    expansion: '5×4×3×2×1',
    primaryResult: '5! = 120',
  },
  prose:
    '5! expands to 5×4×3×2×1 and equals 120.',
} as const;
