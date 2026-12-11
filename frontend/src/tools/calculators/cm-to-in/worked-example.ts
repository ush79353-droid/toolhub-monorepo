/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 cm to inches',
  inputs: {
    source: 'centimeters' as const,
    centimeters: 100,
    inches: null,
  },
  outputs: {
    centimeters: 100,
    inches: 39.37007874015748,
    explanation: '100 cm ÷ 2.54 = 39.3700787402 in',
  },
  prose:
    '100 cm equals 39.37007874015748 inches (100 ÷ 2.54).',
} as const;
