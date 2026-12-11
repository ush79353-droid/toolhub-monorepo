/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '32°F to Celsius',
  inputs: {
    source: 'fahrenheit' as const,
    fahrenheit: 32,
    celsius: null,
  },
  outputs: {
    fahrenheit: 32,
    celsius: 0,
    explanation: '(32 − 32) × 5/9 = 0°C',
    displayCelsius: '0',
  },
  prose:
    '32°F converts to 0°C using (°F − 32) × 5/9.',
} as const;
