/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Floor division of 33 by 4',
  inputs: {
    a: '33',
    b: '4',
  },
  outputs: {
    quotientFormatted: '8',
    remainderFormatted: '1',
    ordinaryFormatted: '8.25',
    primaryResult: '33 // 4 = 8',
  },
  prose:
    'Floor division of 33 by 4 gives quotient 8 and remainder 1 (ordinary division ≈ 8.25).',
} as const;
