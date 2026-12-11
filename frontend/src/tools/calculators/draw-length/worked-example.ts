/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '70-inch wingspan draw length',
  inputs: {
    wingspan: 70,
    wingspanUnit: 'in' as const,
    drawLengthUnit: 'in' as const,
  },
  outputs: {
    wingspanCm: 177.8,
    drawLengthCm: 71.12,
    drawLengthIn: 28,
    formattedDrawLength: '28',
  },
  prose:
    'A 70-inch wingspan estimates a 28-inch draw length (wingspan ÷ 2.5).',
} as const;
