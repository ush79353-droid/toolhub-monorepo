/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Kelvin to Fahrenheit at 300 K',
  inputs: {
    source: 'kelvin' as const,
    kelvin: 300,
    fahrenheit: null,
  },
  outputs: {
    source: 'kelvin' as const,
    kelvin: 300,
    fahrenheit: 80.33,
    explanation: '(300 − 273.15) × 9/5 + 32 = 80.33°F',
  },
  prose:
    '300 K converts to 80.33°F using °F = (K − 273.15) × 9/5 + 32.',
} as const;
