/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Kelvin to Celsius at 300 K',
  inputs: {
    source: 'kelvin' as const,
    kelvin: 300,
    celsius: null,
  },
  outputs: {
    source: 'kelvin' as const,
    kelvin: 300,
    celsius: 26.85,
    explanation: '300 − 273.15 = 26.85°C',
  },
  prose:
    '300 K converts to 26.85°C using °C = K − 273.15.',
} as const;
