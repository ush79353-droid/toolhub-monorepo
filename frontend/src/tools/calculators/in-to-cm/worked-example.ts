/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '72 inches to centimeters',
  inputs: {
    source: 'inches' as const,
    inches: 72,
    centimeters: null,
  },
  outputs: {
    inches: 72,
    centimeters: 182.88,
    explanation: '72 in × 2.54 = 182.88 cm',
  },
  prose:
    '72 inches equal 182.88 centimeters (72 × 2.54).',
} as const;
