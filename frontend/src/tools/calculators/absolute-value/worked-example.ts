/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Absolute value of a negative number',
  inputs: {
    x: -25,
  },
  outputs: {
    abs: 25,
    signKind: 'negative',
    formattedX: '-25',
    formattedAbs: '25',
  },
  prose:
    'For x = -25, the absolute value is 25 (distance from zero after flipping the negative sign).',
} as const;
